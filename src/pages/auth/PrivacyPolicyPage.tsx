import { formatNumericDate } from '../../lib/date';
import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Shield, ArrowRight } from 'lucide-react';
import { Card } from '../../components/common/Card';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>سياسة الخصوصية | Dental Platform - منصة طب الأسنان</title>
        <meta name="description" content="سياسة الخصوصية وحماية البيانات في تطبيقات وموقع منصة طب الأسنان Dental Platform." />
        <link rel="canonical" href="https://dental-platform.com/privacy-policy" />
        <meta property="og:title" content="سياسة الخصوصية | Dental Platform - منصة طب الأسنان" />
        <meta property="og:description" content="سياسة الخصوصية وحماية البيانات في تطبيقات وموقع منصة طب الأسنان Dental Platform." />
        <meta property="og:url" content="https://dental-platform.com/privacy-policy" />
      </Helmet>
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-primary-dark text-white py-12 px-4">
        <div className="container mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-10 h-10" />
            <h1 className="text-3xl md:text-4xl font-bold">سياسة الخصوصية</h1>
          </div>
          <p className="text-lg opacity-90">آخر تحديث: {formatNumericDate(new Date())}</p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 space-y-6">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">مقدمة</h2>
              <p className="text-gray-700 leading-relaxed">
                نحن في <strong>Dental Platform (منصة طب الأسنان)</strong> نلتزم بحماية خصوصيتك وأمان معلوماتك الشخصية.
                تنطبق سياسة الخصوصية هذه على المنصة الإلكترونية (<span dir="ltr">dental-platform.com</span>) وتطبيق القطاع الطبي
                (<span dir="ltr">Dental Platform — com.dentalplatform.pro</span>) وتطبيق المراجعين
                (<span dir="ltr">منصة طب الأسنان — com.dentalplatform.patient</span>) وتطبيق سطح المكتب، وتوضح كيفية جمع
                واستخدام وحماية المعلومات عند استخدام خدماتنا.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">المعلومات التي نجمعها</h2>
              <div className="space-y-3 text-gray-700">
                <h3 className="font-semibold text-lg">1. المعلومات الشخصية:</h3>
                <ul className="list-disc pr-6 space-y-2">
                  <li>الاسم الكامل</li>
                  <li>البريد الإلكتروني</li>
                  <li>رقم الهاتف</li>
                  <li>العنوان (للأطباء والموردين)</li>
                  <li>معلومات العيادة (للأطباء)</li>
                  <li>معلومات الشركة (للموردين)</li>
                </ul>

                <h3 className="font-semibold text-lg mt-4">2. المعلومات الطبية (للمرضى):</h3>
                <ul className="list-disc pr-6 space-y-2">
                  <li>السجل الطبي</li>
                  <li>تاريخ العلاجات</li>
                  <li>الأعراض والتشخيصات</li>
                  <li>المواعيد والزيارات</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">كيفية استخدام المعلومات</h2>
              <ul className="list-disc pr-6 space-y-2 text-gray-700">
                <li>تقديم وتحسين خدماتنا</li>
                <li>التواصل معك بشأن حسابك والخدمات</li>
                <li>معالجة المعاملات والمواعيد</li>
                <li>تخصيص تجربة المستخدم</li>
                <li>تحليل وتحسين أداء المنصة</li>
                <li>الامتثال للمتطلبات القانونية</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">حماية المعلومات</h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                نتخذ تدابير أمنية صارمة لحماية معلوماتك الشخصية:
              </p>
              <ul className="list-disc pr-6 space-y-2 text-gray-700">
                <li>تشفير البيانات أثناء النقل والتخزين</li>
                <li>خوادم آمنة محمية بجدران نارية</li>
                <li>الوصول المحدود للموظفين المصرح لهم فقط</li>
                <li>مراجعات أمنية منتظمة</li>
                <li>الامتثال لمعايير حماية البيانات الدولية</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">مشاركة المعلومات</h2>
              <p className="text-gray-700 leading-relaxed">
                لا نبيع أو نؤجر معلوماتك الشخصية لأطراف ثالثة. قد نشارك معلوماتك فقط في الحالات التالية:
              </p>
              <ul className="list-disc pr-6 space-y-2 text-gray-700 mt-3">
                <li>مع الأطباء لتقديم الرعاية الطبية (بموافقتك)</li>
                <li>مع مقدمي الخدمات الذين يساعدوننا في تشغيل المنصة</li>
                <li>عند الامتثال للقوانين والأنظمة</li>
                <li>لحماية حقوقنا وسلامة المستخدمين</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">صلاحيات الجهاز والتخزين المحلي</h2>
              <ul className="list-disc pr-6 space-y-2 text-gray-700 leading-relaxed">
                <li>
                  <strong>الموقع الجغرافي (<span dir="ltr">Location</span>):</strong> يُستخدم فقط عند موافقة المستخدم أثناء استخدام الخريطة لعرض أقرب عيادات الأسنان ومراكز الطوارئ، ولا يتم تتبع الموقع في الخلفية أو بيعه لأي طرف ثالث.
                </li>
                <li>
                  <strong>الإشعارات (<span dir="ltr">Notifications</span>):</strong> تُستخدم لإرسال تنبيهات المواعيد، وحالات الطلبات، وإشعارات المجتمع والتحديثات المهمة. يمكنك إيقافها في أي وقت من إعدادات جهازك.
                </li>
                <li>
                  <strong>التخزين المحلي والعمل دون إنترنت:</strong> نحتفظ بنسخة مشفرة/محلية مؤقتة على جهازك لبعض بيانات العيادة لدعم العمل السلس عند انقطاع الاتصال، وتتم مزامنتها تلقائياً عند عودة الإنترنت.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">إخلاء المسؤولية الطبية</h2>
              <p className="text-gray-700 leading-relaxed">
                المحتوى التوعوي، وأدلة الإسعافات الأولية، والمساعد الذكي داخل المنصة تهدف إلى التثقيف والإرشاد الأولي فقط، ولا تُعد بديلاً عن الفحص السريري أو التشخيص الطبي أو العلاج المباشر من طبيب أسنان مختص أو خدمات الطوارئ.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">حقوقك وحذف الحساب</h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                لديك الحق في:
              </p>
              <ul className="list-disc pr-6 space-y-2 text-gray-700">
                <li>الوصول إلى معلوماتك الشخصية وتصحيحها أو تحديثها.</li>
                <li>طلب حذف حسابك وبياناتك الشخصية في أي وقت من داخل إعدادات الملف الشخصي في التطبيق أو عبر{' '}
                  <Link to="/delete-account" className="text-primary font-bold hover:underline">
                    صفحة طلب حذف الحساب
                  </Link>
                  ، حيث يتم تعطيل الحساب فوراً واكتمال الحذف النهائي خلال 30 يوماً كحد أقصى.
                </li>
                <li>الاعتراض على معالجة معلوماتك وسحب موافقتك في أي وقت.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">ملفات تعريف الارتباط (Cookies)</h2>
              <p className="text-gray-700 leading-relaxed">
                نستخدم ملفات تعريف الارتباط والتخزين المحلي لتحسين تجربتك على المنصة والحفاظ على جلسة تسجيل الدخول. يمكنك التحكم فيها من خلال إعدادات المتصفح أو الجهاز.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">التغييرات على السياسة</h2>
              <p className="text-gray-700 leading-relaxed">
                قد نقوم بتحديث سياسة الخصوصية من وقت لآخر. سنخطرك بأي تغييرات جوهرية عبر البريد الإلكتروني أو إشعار على المنصة.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">تواصل معنا</h2>
              <p className="text-gray-700 leading-relaxed">
                لأي استفسارات حول سياسة الخصوصية أو ممارسات حماية البيانات لدينا، يرجى التواصل معنا:
              </p>
              <div className="bg-gray-50 rounded-lg p-4 mt-3 space-y-2 text-gray-700">
                <p><strong>البريد الإلكتروني:</strong> <a href="mailto:privacy@dental-platform.com" className="text-primary hover:underline" dir="ltr">privacy@dental-platform.com</a></p>
                <p><strong>الموقع الإلكتروني:</strong> <a href="https://dental-platform.com" className="text-primary hover:underline" dir="ltr">https://dental-platform.com</a></p>
                <p><strong>طلب حذف الحساب:</strong> <Link to="/delete-account" className="text-primary hover:underline" dir="ltr">https://dental-platform.com/delete-account</Link></p>
                <p><strong>العنوان:</strong> بغداد، العراق</p>
              </div>
            </section>
          </Card>

          {/* Back Button */}
          <div className="mt-6 text-center">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 text-primary hover:underline"
            >
              <ArrowRight className="w-4 h-4" />
              العودة لتسجيل الدخول
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
