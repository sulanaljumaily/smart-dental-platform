-- Google Play Compliance & OTA App Versions Migration
-- Includes:
-- 1. public.app_versions (for @capgo/capacitor-updater OTA live updates)
-- 2. public.account_deletion_requests (for Google Play mandatory in-app + web account deletion)
-- 3. Secure RPCs for authenticated in-app deletion & public web deletion requests

-- ── 1. OTA App Versions Table ───────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.app_versions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    version VARCHAR(50) NOT NULL,
    target VARCHAR(50) NOT NULL DEFAULT 'pro', -- 'pro' | 'patient' | 'web'
    bundle_url TEXT NOT NULL,
    description TEXT,
    is_mandatory BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_app_versions_target_created
    ON public.app_versions (target, created_at DESC);

ALTER TABLE public.app_versions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read for app_versions" ON public.app_versions;
CREATE POLICY "Allow public read for app_versions"
    ON public.app_versions FOR SELECT
    USING (true);

DROP POLICY IF EXISTS "Allow admin write for app_versions" ON public.app_versions;
CREATE POLICY "Allow admin write for app_versions"
    ON public.app_versions FOR ALL
    USING (
        (auth.jwt() ->> 'role') = 'service_role'
        OR (auth.jwt() ->> 'email') = 'admin@dental-platform.com'
        OR EXISTS (
            SELECT 1 FROM public.profiles p
            WHERE p.id = auth.uid() AND p.role = 'admin'
        )
    )
    WITH CHECK (
        (auth.jwt() ->> 'role') = 'service_role'
        OR (auth.jwt() ->> 'email') = 'admin@dental-platform.com'
        OR EXISTS (
            SELECT 1 FROM public.profiles p
            WHERE p.id = auth.uid() AND p.role = 'admin'
        )
    );

-- ── 2. Account Deletion Requests Table ──────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.account_deletion_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    email TEXT NOT NULL,
    full_name TEXT,
    role TEXT,
    source TEXT NOT NULL DEFAULT 'in_app' CHECK (source IN ('in_app', 'web')),
    reason TEXT,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'cancelled')),
    requested_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    scheduled_purge_at TIMESTAMPTZ NOT NULL DEFAULT (now() + interval '30 days'),
    processed_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_account_deletion_requests_user_status
    ON public.account_deletion_requests (user_id, status);

CREATE INDEX IF NOT EXISTS idx_account_deletion_requests_email_status
    ON public.account_deletion_requests (lower(email), status);

ALTER TABLE public.account_deletion_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own deletion requests" ON public.account_deletion_requests;
CREATE POLICY "Users can view own deletion requests"
    ON public.account_deletion_requests FOR SELECT
    USING (
        auth.uid() = user_id
        OR (auth.jwt() ->> 'role') = 'service_role'
        OR EXISTS (
            SELECT 1 FROM public.profiles p
            WHERE p.id = auth.uid() AND p.role = 'admin'
        )
    );

DROP POLICY IF EXISTS "Admins can manage deletion requests" ON public.account_deletion_requests;
CREATE POLICY "Admins can manage deletion requests"
    ON public.account_deletion_requests FOR ALL
    USING (
        (auth.jwt() ->> 'role') = 'service_role'
        OR EXISTS (
            SELECT 1 FROM public.profiles p
            WHERE p.id = auth.uid() AND p.role = 'admin'
        )
    )
    WITH CHECK (
        (auth.jwt() ->> 'role') = 'service_role'
        OR EXISTS (
            SELECT 1 FROM public.profiles p
            WHERE p.id = auth.uid() AND p.role = 'admin'
        )
    );

-- ── 3. Authenticated In-App Deletion Request RPC ────────────────────────────
CREATE OR REPLACE FUNCTION public.request_self_account_deletion(p_reason TEXT DEFAULT NULL)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_uid UUID := auth.uid();
    v_email TEXT;
    v_full_name TEXT;
    v_role TEXT;
    v_req_id UUID;
    v_purge_at TIMESTAMPTZ;
BEGIN
    IF v_uid IS NULL THEN
        RAISE EXCEPTION 'Authentication required';
    END IF;

    SELECT p.email, p.full_name, p.role
    INTO v_email, v_full_name, v_role
    FROM public.profiles p
    WHERE p.id = v_uid;

    IF v_email IS NULL OR btrim(v_email) = '' THEN
        SELECT u.email INTO v_email FROM auth.users u WHERE u.id = v_uid;
    END IF;

    v_email := COALESCE(NULLIF(btrim(v_email), ''), v_uid::text || '@deleted.local');

    -- Prevent duplicate pending rows for the same user
    SELECT id, scheduled_purge_at
    INTO v_req_id, v_purge_at
    FROM public.account_deletion_requests
    WHERE user_id = v_uid AND status = 'pending'
    ORDER BY requested_at DESC
    LIMIT 1;

    IF v_req_id IS NULL THEN
        INSERT INTO public.account_deletion_requests (
            user_id, email, full_name, role, source, reason, status, requested_at, scheduled_purge_at
        )
        VALUES (
            v_uid,
            v_email,
            v_full_name,
            v_role,
            'in_app',
            NULLIF(btrim(COALESCE(p_reason, '')), ''),
            'pending',
            now(),
            now() + interval '30 days'
        )
        RETURNING id, scheduled_purge_at INTO v_req_id, v_purge_at;
    END IF;

    -- Deactivate account immediately and stop all push notifications
    UPDATE public.profiles
    SET banned = true, updated_at = now()
    WHERE id = v_uid;

    IF EXISTS (
        SELECT 1 FROM information_schema.tables
        WHERE table_schema = 'public' AND table_name = 'user_push_tokens'
    ) THEN
        UPDATE public.user_push_tokens
        SET is_active = false, updated_at = now()
        WHERE user_id = v_uid;
    END IF;

    RETURN jsonb_build_object(
        'ok', true,
        'request_id', v_req_id,
        'scheduled_purge_at', v_purge_at
    );
END;
$$;

REVOKE ALL ON FUNCTION public.request_self_account_deletion(TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.request_self_account_deletion(TEXT) TO authenticated;

-- ── 4. Public Web Deletion Request RPC (/delete-account) ────────────────────
CREATE OR REPLACE FUNCTION public.submit_web_account_deletion_request(
    p_email TEXT,
    p_full_name TEXT DEFAULT NULL,
    p_reason TEXT DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_email TEXT := lower(btrim(COALESCE(p_email, '')));
    v_existing_id UUID;
    v_existing_purge TIMESTAMPTZ;
    v_user_id UUID;
    v_role TEXT;
BEGIN
    IF v_email = '' OR v_email !~* '^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$' THEN
        RETURN jsonb_build_object('ok', false, 'error', 'يرجى إدخال بريد إلكتروني صحيح');
    END IF;

    SELECT id, scheduled_purge_at
    INTO v_existing_id, v_existing_purge
    FROM public.account_deletion_requests
    WHERE lower(email) = v_email AND status = 'pending'
    ORDER BY requested_at DESC
    LIMIT 1;

    IF v_existing_id IS NOT NULL THEN
        RETURN jsonb_build_object(
            'ok', true,
            'duplicate', true,
            'request_id', v_existing_id,
            'scheduled_purge_at', v_existing_purge
        );
    END IF;

    SELECT p.id, p.role
    INTO v_user_id, v_role
    FROM public.profiles p
    WHERE lower(p.email) = v_email
    LIMIT 1;

    INSERT INTO public.account_deletion_requests (
        user_id, email, full_name, role, source, reason, status, requested_at, scheduled_purge_at
    )
    VALUES (
        v_user_id,
        v_email,
        NULLIF(btrim(COALESCE(p_full_name, '')), ''),
        v_role,
        'web',
        NULLIF(btrim(COALESCE(p_reason, '')), ''),
        'pending',
        now(),
        now() + interval '30 days'
    )
    RETURNING id, scheduled_purge_at INTO v_existing_id, v_existing_purge;

    RETURN jsonb_build_object(
        'ok', true,
        'request_id', v_existing_id,
        'scheduled_purge_at', v_existing_purge
    );
END;
$$;

REVOKE ALL ON FUNCTION public.submit_web_account_deletion_request(TEXT, TEXT, TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.submit_web_account_deletion_request(TEXT, TEXT, TEXT) TO anon, authenticated;
