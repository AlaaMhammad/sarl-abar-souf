import { ChevronRight, FileText, CheckCircle, AlertCircle, Shield } from 'lucide-react';

interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
  const sections = [
    {
      title: 'قبول الشروط',
      content: 'باستخدام تطبيق SARL ABAR SOUF، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي جزء من هذه الشروط، يرجى عدم استخدام التطبيق.'
    },
    {
      title: 'الخدمات المقدمة',
      content: 'نقدم خدمات الحراسة الليلية للمحلات التجارية بما في ذلك الحراسة العادية، المشددة، المراقبة بالكاميرات، الدوريات الأمنية، والحراسة مع أنظمة الإنذار. جميع الخدمات تخضع للتوفر ويتم تقديمها وفقاً للمعايير المهنية.'
    },
    {
      title: 'الحجز والإلغاء',
      content: 'يمكنك حجز خدماتنا من خلال التطبيق. يجب إلغاء الحجوزات قبل 24 ساعة على الأقل من موعد الخدمة لتجنب رسوم الإلغاء. نحتفظ بالحق في إلغاء أو تعديل أي حجز في حالات الضرورة القصوى.'
    },
    {
      title: 'الدفع والأسعار',
      content: 'جميع الأسعار معروضة بالريال السعودي وتشمل ضريبة القيمة المضافة (15%). الدفع نقداً عند تقديم الخدمة. نحتفظ بالحق في تعديل الأسعار في أي وقت دون إشعار مسبق.'
    },
    {
      title: 'مسؤولية العميل',
      content: 'أنت مسؤول عن توفير معلومات دقيقة عن محلك التجاري، بما في ذلك العنوان الصحيح، طبيعة المحل، والبضائع الموجودة. يجب أن تكون جميع المفاتيح والأقفال جاهزة وصالحة للاستخدام.'
    },
    {
      title: 'مسؤوليتنا',
      content: 'نبذل قصارى جهدنا لتقديم خدمات حراسة احترافية وآمنة لمحلك التجاري. ومع ذلك، لا نتحمل المسؤولية عن أي خسائر تحدث بسبب معلومات غير دقيقة مقدمة من العميل أو أحداث قهرية خارجة عن سيطرتنا.'
    },
    {
      title: 'الطوارئ الأمنية',
      content: 'في حالة الطوارئ الأمنية، سنتصل بك فوراً ونتخذ الإجراءات اللازمة بما في ذلك الاتصال بالجهات الأمنية المختصة. سيتم توثيق جميع الأحداث في تقارير مفصلة.'
    },
    {
      title: 'سرية المعلومات',
      content: 'نحترم خصوصيتك ونحافظ على سرية جميع معلوماتك الشخصية وفقاً لسياسة الخصوصية الخاصة بنا. لن نشارك معلوماتك مع أطراف ثالثة دون موافقتك.'
    },
    {
      title: 'حقوق الملكية الفكرية',
      content: 'جميع محتويات التطبيق بما في ذلك الشعارات والنصوص والصور محمية بحقوق الملكية الفكرية. لا يجوز نسخ أو توزيع أو استخدام أي محتوى دون إذن كتابي مسبق.'
    },
    {
      title: 'تعديل الشروط',
      content: 'نحتفظ بالحق في تعديل هذه الشروط والأحكام في أي وقت. سيتم إخطارك بأي تغييرات جوهرية عبر التطبيق أو البريد الإلكتروني. استمرارك في استخدام التطبيق بعد التعديلات يعني قبولك للشروط الجديدة.'
    },
    {
      title: 'فسخ الحساب',
      content: 'يمكنك فسخ حسابك في أي وقت من خلال إعدادات التطبيق. نحتفظ بالحق في تعليق أو إنهاء حسابك في حالة انتهاك هذه الشروط أو السلو�� غير المناسب.'
    },
    {
      title: 'القانون الحاكم',
      content: 'تخضع هذه الشروط والأحكام لقوانين المملكة العربية السعودية. أي نزاع ناشئ عن استخدام التطبيق يخضع للاختصاص القضائي للمحاكم السعودية.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-gray-100 to-gray-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#081e38] via-[#0a2545] to-[#0c2d52] px-4 py-6 sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-white" />
          </button>
          <div className="flex-1">
            <h1 className="text-white font-bold text-xl">الشروط والأحكام</h1>
            <p className="text-white/70 text-sm">شروط استخدام التطبيق</p>
          </div>
          <div className="w-12 h-12 bg-[#f0ed59] rounded-2xl flex items-center justify-center">
            <FileText className="w-6 h-6 text-[#081e38]" />
          </div>
        </div>
      </div>

      {/* Last Updated */}
      <div className="px-4 pt-6">
        <div className="bg-[#f0ed59]/20 rounded-2xl p-4 border-2 border-[#f0ed59]/30">
          <p className="text-[#081e38] text-sm">
            <strong>آخر تحديث:</strong> فبراير 2026
          </p>
          <p className="text-gray-700 text-sm mt-2">
            يرجى قراءة هذه الشروط والأحكام بعناية قبل استخدام خدماتنا.
          </p>
        </div>
      </div>

      {/* Terms Sections */}
      <div className="px-4 py-6 space-y-4">
        {sections.map((section, index) => (
          <div 
            key={index}
            className="bg-white rounded-2xl p-5 border-2 border-[#081e38]/10 hover:border-[#f0ed59]/50 transition-all"
          >
            <h3 className="text-gray-900 font-bold text-lg mb-3 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-[#f0ed59]" />
              {index + 1}. {section.title}
            </h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              {section.content}
            </p>
          </div>
        ))}
      </div>

      {/* Important Notice */}
      <div className="px-4 pb-6">
        <div className="bg-gradient-to-br from-[#081e38] to-[#0a2545] rounded-2xl p-5 text-white">
          <h3 className="font-bold mb-3 flex items-center gap-2">
            <Shield className="w-5 h-5 text-[#f0ed59]" />
            ملاحظة هامة
          </h3>
          <p className="text-white/90 text-sm leading-relaxed mb-3">
            باستخدامك لتطبيق SARL ABAR SOUF، فإنك تقر بأنك قرأت وفهمت ووافقت على جميع الشروط والأحكام المذكورة أعلاه.
          </p>
          <div className="bg-white/10 rounded-xl p-3 mt-3">
            <p className="text-[#f0ed59] text-sm font-medium">
              لأي استفسارات بخصوص الشروط والأحكام، يرجى التواصل معنا على: legal@sarlabarsouf.shop
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}