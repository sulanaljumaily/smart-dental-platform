import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Trash2, ShieldAlert, CheckCircle2, ArrowRight, Loader2, Mail, Clock } from 'lucide-react';
import { toast } from 'sonner';
import { Card } from '../../components/common/Card';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { AccountDeletionCard } from '../../components/common/AccountDeletionCard';

export const DeleteAccountPage: React.FC = () => {
  const { user } = useAuth();
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleWebSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || submitting) return;
    setSubmitting(true);
    try {
      const { data, error } = await supabase.rpc('submit_web_account_deletion_request', {
        p_email: email.trim(),
        p_full_name: fullName.trim() || null,
        p_reason: reason.trim() || null,
      });
      if (error || !data?.ok) {
        throw new Error(data?.error || error?.message || 'تعذّر إرسال الطلب');
      }
      setSubmitted(true);
      toast.success(
        data.duplicate
          ? 'لديك طلب حذف قيد المعالجة بالفعل لهذا البريد الإلكتروني.'
          : 'تم استلام طلب حذف الحساب بنجاح وسيتم التنفيذ خلال 30 يوماً.'
      );
    } catch (err: any) {
      toast.error(err?.message || 'حدث خطأ أثناء إرسال طلب حذف الحساب');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-right" dir="rtl">
      <Helmet>
        <title>حذف الحساب والبيانات | Dental Platform - منصة طب الأسنان</title>
        <meta
          name="description"
          content="اطلب حذف حسابك وبياناتك الشخصية من تطبيقات منصة طب الأسنان Dental Platform."
        />
        <link rel="canonical" href="https://dental-platform.com/delete-account" />
      </Helmet>

      {/* Header */}
      <div className="bg-gradient-to-r from-red-700 to-rose-600 text-white py-10 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="flex items-center gap-3 mb-3">
            <Trash2 className="w-9 h-9" />
            <h1 className="text-2xl sm:text-3xl font-black">حذف الحساب والبيانات الشخصية</h1>
          </div>
          <p className="text-sm sm:text-base text-red-50 leading-relaxed">
            تنطبق هذه الصفحة على جميع تطبيقات <strong>Dental Platform / منصة طب الأسنان</strong> (تطبيق الأطباء والقطاع الطبي
            <span className="mx-1 font-mono" dir="ltr">com.dentalplatform.pro</span>
            وتطبيق المراجعين
            <span className="mx-1 font-mono" dir="ltr">com.dentalplatform.patient</span>
            والمنصة الإلكترونية).
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-4xl px-4 py-8 space-y-6">
        {/* Logged-in quick action */}
        {user && <AccountDeletionCard />}

        <Card className="p-6 sm:p-8 space-y-6">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-red-600" />
              خطوات حذف الحساب من داخل التطبيق
            </h2>
            <ol className="list-decimal pr-6 space-y-2 text-sm text-gray-700 leading-relaxed">
              <li>
                <strong>تطبيق القطاع الطبي (الأطباء / الطاقم):</strong> افتح <strong>الملف الشخصي</strong> ← تبويب{' '}
                <strong>إعدادات الأمان والدخول</strong> ← اضغط زر <strong>حذف الحساب</strong> وأكّد الطلب.
              </li>
              <li>
                <strong>تطبيق المراجعين (المرضى):</strong> افتح <strong>لوحة المراجع</strong> ← تبويب{' '}
                <strong>الملف الشخصي</strong> ← اضغط زر <strong>حذف الحساب</strong> وأكّد الطلب.
              </li>
              <li>
                <strong>المختبرات والموردون:</strong> افتح <strong>الملف الشخصي</strong> ← تبويب{' '}
                <strong>الإعدادات</strong> ← اضغط زر <strong>حذف الحساب</strong> وأكّد الطلب.
              </li>
            </ol>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-red-50 border border-red-100 p-4 space-y-2">
              <h3 className="font-bold text-red-900 text-sm">البيانات التي يتم حذفها</h3>
              <ul className="list-disc pr-5 text-xs text-red-800 space-y-1.5 leading-relaxed">
                <li>بيانات تسجيل الدخول والبريد الإلكتروني والملف الشخصي.</li>
                <li>صورة الحساب والمعلومات الشخصية ورقم الهاتف.</li>
                <li>رموز الإشعارات المرتبطة بالأجهزة (<span dir="ltr">Push Tokens</span>) وسجل الإشعارات.</li>
                <li>التفضيلات المحفوظة والرسائل الشخصية المرتبطة بالحساب.</li>
              </ul>
            </div>

            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2">
              <h3 className="font-bold text-slate-900 text-sm">البيانات المحتفظ بها لأسباب قانونية</h3>
              <ul className="list-disc pr-5 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                <li>قد تحتفظ العيادات الطبية بالسجلات العلاجية والفواتير المالية الملزِمة قانونياً وفق الأنظمة الصحية والضريبية.</li>
                <li>تُفصل هذه السجلات عن بيانات تسجيل الدخول ولا تُستخدم لأي أغراض تسويقية أو تعريفية.</li>
              </ul>
            </div>
          </section>

          <div className="flex items-start gap-3 rounded-2xl bg-blue-50 border border-blue-100 p-4 text-xs sm:text-sm text-blue-900">
            <Clock className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>المدة الزمنية للحذف:</strong> يتم تعطيل الحساب وإيقاف الإشعارات فوراً عند إرسال الطلب من داخل التطبيق،
              ويكتمل الحذف النهائي لجميع البيانات الشخصية من قواعد البيانات والنسخ التشغيلية خلال مدة أقصاها <strong>30 يوماً</strong>.
            </p>
          </div>
        </Card>

        {/* Public Web Deletion Request Form */}
        <Card className="p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            طلب حذف الحساب عبر الويب (بدون تسجيل دخول)
          </h2>
          <p className="text-sm text-gray-600 mb-5">
            إذا لم يعد بإمكانك الوصول إلى التطبيق، يمكنك تقديم طلب حذف حسابك مباشرة عبر النموذج التالي وسيتواصل معك فريق الخصوصية لتأكيد الملكية وإتمام الحذف.
          </p>

          {submitted ? (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
              <h3 className="text-lg font-bold text-emerald-900">تم استلام طلبك بنجاح</h3>
              <p className="text-sm text-emerald-800">
                سجّلنا طلب حذف الحساب للبريد <span className="font-mono font-bold" dir="ltr">{email}</span> وسيتم
                التحقق وتنفيذ الحذف النهائي خلال 30 يوماً كحد أقصى.
              </p>
            </div>
          ) : (
            <form onSubmit={handleWebSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">
                  البريد الإلكتروني المسجّل في الحساب <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  dir="ltr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-red-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">
                  الاسم الكامل (اختياري)
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="الاسم المسجّل في المنصة"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-red-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">
                  سبب الطلب أو ملاحظات إضافية (اختياري)
                </label>
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  rows={3}
                  placeholder="اكتب أي تفاصيل تساعدنا في التحقق من الحساب..."
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 bg-white text-gray-900 text-sm focus:ring-2 focus:ring-red-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting || !email.trim()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 disabled:bg-red-300 text-white font-bold text-sm transition-colors cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>جاري إرسال الطلب...</span>
                  </>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4" />
                    <span>إرسال طلب حذف الحساب</span>
                  </>
                )}
              </button>
            </form>
          )}

          <div className="mt-6 pt-5 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3 text-xs text-gray-600">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-gray-400" />
              <span>للاستفسار المباشر:</span>
              <a href="mailto:privacy@dental-platform.com" className="font-bold text-blue-600 hover:underline" dir="ltr">
                privacy@dental-platform.com
              </a>
            </div>
            <Link to="/privacy-policy" className="font-bold text-blue-600 hover:underline">
              الاطلاع على سياسة الخصوصية
            </Link>
          </div>
        </Card>

        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-bold text-gray-600 hover:text-primary">
            <ArrowRight className="w-4 h-4" />
            <span>العودة إلى الصفحة الرئيسية</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
