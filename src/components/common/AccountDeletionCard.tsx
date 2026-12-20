import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, AlertTriangle, Loader2, X, ExternalLink } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';

interface AccountDeletionCardProps {
  className?: string;
}

export const AccountDeletionCard: React.FC<AccountDeletionCardProps> = ({ className = '' }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [confirmText, setConfirmText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!user) return null;

  const isConfirmationValid = confirmed && confirmText.trim() === 'حذف';

  const handleConfirmDelete = async () => {
    if (!isConfirmationValid || submitting) return;
    setSubmitting(true);
    try {
      const { data, error } = await supabase.rpc('request_self_account_deletion', {
        p_reason: reason.trim() || null,
      });
      if (error || !data?.ok) {
        throw new Error(error?.message || 'تعذّر إرسال طلب حذف الحساب');
      }

      toast.success('تم تعطيل حسابك وجدولة حذفه نهائياً خلال 30 يوماً.');
      setOpen(false);
      await logout();

      const target =
        import.meta.env.VITE_BUILD_TARGET === 'patient' || user.role === 'patient'
          ? '/patient-login'
          : '/login';
      navigate(target, { replace: true });
    } catch (err: any) {
      toast.error(err?.message || 'حدث خطأ أثناء تنفيذ طلب حذف الحساب');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div
        className={`rounded-2xl border border-red-200 bg-red-50/60 p-5 sm:p-6 text-right ${className}`}
        dir="rtl"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center shrink-0 mt-0.5">
              <Trash2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-red-900">حذف الحساب والبيانات</h3>
              <p className="text-xs sm:text-sm text-red-700/90 mt-1 leading-relaxed">
                عند تأكيد الحذف سيتم تعطيل حسابك وإيقاف الإشعارات فوراً، وحذف بياناتك الشخصية نهائياً خلال 30 يوماً.
              </p>
              <Link
                to="/delete-account"
                className="inline-flex items-center gap-1 text-xs font-bold text-red-800 hover:underline mt-2"
              >
                <span>عرض تفاصيل سياسة حذف البيانات</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setConfirmed(false);
              setConfirmText('');
              setReason('');
              setOpen(true);
            }}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-bold shadow-sm transition-colors shrink-0 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            <span>حذف الحساب</span>
          </button>
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          dir="rtl"
          onClick={() => !submitting && setOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-red-100 text-right space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-black text-gray-900">تأكيد حذف الحساب</h4>
                  <p className="text-xs text-gray-500 mt-0.5">{user.email}</p>
                </div>
              </div>
              <button
                type="button"
                disabled={submitting}
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-xl hover:bg-gray-100 text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 text-xs text-amber-900 leading-relaxed space-y-1">
              <p className="font-bold">ماذا سيحدث بعد التأكيد؟</p>
              <ul className="list-disc pr-4 space-y-1">
                <li>تعطيل تسجيل الدخول وإيقاف جميع الإشعارات فوراً.</li>
                <li>حذف بيانات حسابك الشخصية وتوكنات الأجهزة نهائياً خلال 30 يوماً.</li>
                <li>تُحفظ السجلات الطبية والمالية القانونية فقط بمعزل عن الحساب عند الاقتضاء النظامي.</li>
              </ul>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                سبب الحذف (اختياري)
              </label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                rows={2}
                placeholder="ساعدنا على تحسين المنصة..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-red-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                اكتب كلمة <span className="text-red-600 font-black">حذف</span> للتأكيد
              </label>
              <input
                type="text"
                value={confirmText}
                onChange={(e) => setConfirmText(e.target.value)}
                placeholder="حذف"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-red-500 focus:outline-none"
              />
            </div>

            <label className="flex items-start gap-2.5 text-xs text-gray-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(e) => setConfirmed(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded border-gray-300 text-red-600 focus:ring-red-500"
              />
              <span>أؤكد رغبتي في تعطيل حسابي وجدولة حذفه نهائياً مع علمي بأنه لا يمكن التراجع بعد اكتمال الحذف.</span>
            </label>

            <div className="flex items-center gap-2.5 pt-2">
              <button
                type="button"
                disabled={!isConfirmationValid || submitting}
                onClick={handleConfirmDelete}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-red-600 hover:bg-red-700 disabled:bg-red-300 text-white text-sm font-bold transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>جاري تنفيذ الطلب...</span>
                  </>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4" />
                    <span>تأكيد حذف الحساب</span>
                  </>
                )}
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={() => setOpen(false)}
                className="py-2.5 px-4 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-bold transition-colors"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
