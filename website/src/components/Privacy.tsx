import { ChevronRight, Shield, Lock, Eye, Database, UserCheck, AlertCircle } from 'lucide-react';

interface PrivacyProps {
  onBack: () => void;
}

export function Privacy({ onBack }: PrivacyProps) {
  const sections = [
    {
      icon: Database,
      title: 'جمع المعلومات',
      content: 'نقوم بجمع المعلومات الشخصية التي تقدمها عند التسجيل في التطبيق، بما في ذلك الاسم والبريد الإلكتروني ورقم الهاتف. كما نجمع معلومات عن حجوزاتك واستخدامك للخدمات لتحسين تجربتك.'
    },
    {
      icon: Lock,
      title: 'استخدام المعلومات',
      content: 'نستخدم معلوماتك الشخصية لتقديم خدمات الحراسة الليلية، معالجة الحجوزات، التواصل معك بخصوص خدماتك، وإرسال تحديثات مهمة. لن نستخدم معلوماتك لأغراض تسويقية دون موافقتك.'
    },
    {
      icon: Shield,
      title: 'حماية البيانات',
      content: 'نتخذ إجراءات أمنية صارمة لحماية معلوماتك الشخصية من الوصول غير المصرح به أو التعديل أو الإفصاح أو الإتلاف. يتم تخزين بيانات بشكل آمن باستخدام تقنيات التشفير الحديثة.'
    },
    {
      icon: Eye,
      title: 'مشاركة المعلومات',
      content: 'لا نبيع أو نؤجر أو نشارك معلوماتك الشخصية مع أطراف ثالثة إلا في الحالات الضرورية لتقديم الخدمة (مثل مقدمي خدمات الرعاية) أو عند الطلب القانوني من الجهات المختصة.'
    },
    {
      icon: UserCheck,
      title: 'حقوقك',
      content: 'لديك الحق في الوصول إلى معلوماتك الشخصية، تصحيحها، أو حذفها في أي وقت. يمكنك أيضاً الاعتراض على معالجة بياناتك أو طلب نقلها. للقيام بذلك، يرجى التواصل معنا عبر البريد الإلكتروني.'
    },
    {
      icon: AlertCircle,
      title: 'الكوكيز والتتبع',
      content: 'يستخدم التطبيق localStorage لحفظ بيانات الجلسة والحجوزات محلياً على جهازك. لا نستخدم كوكيز تتبع طرف ثالث ولا نشارك بيانات استخدامك مع أطراف خارجية لأغراض إعلانية.'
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
            <h1 className="text-white font-bold text-xl">سياسة الخصوصية</h1>
            <p className="text-white/70 text-sm">كيف نحمي بياناتك</p>
          </div>
          <div className="w-12 h-12 bg-[#f0ed59] rounded-2xl flex items-center justify-center">
            <Shield className="w-6 h-6 text-[#081e38]" />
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
            نحن في SARL ABAR SOUF ملتزمون بحماية خصوصيتك وأمان معلوماتك الشخصية.
          </p>
        </div>
      </div>

      {/* Privacy Sections */}
      <div className="px-4 py-6 space-y-4">
        {sections.map((section, index) => {
          const Icon = section.icon;
          return (
            <div 
              key={index}
              className="bg-white rounded-2xl p-5 border-2 border-[#081e38]/10 hover:border-[#f0ed59]/50 transition-all"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#081e38] to-[#0a2545] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-gray-900 font-bold text-lg flex-1">{section.title}</h3>
              </div>
              <p className="text-gray-700 text-sm leading-relaxed mr-13">
                {section.content}
              </p>
            </div>
          );
        })}
      </div>

      {/* Important Notice */}
      <div className="px-4 pb-6">
        <div className="bg-gradient-to-br from-[#081e38] to-[#0a2545] rounded-2xl p-5 text-white">
          <h3 className="font-bold mb-3 flex items-center gap-2">
            <Lock className="w-5 h-5 text-[#f0ed59]" />
            التزامنا بالخصوصية
          </h3>
          <p className="text-white/90 text-sm leading-relaxed mb-3">
            نحن نأخذ خصوصيتك على محمل الجد. جميع بياناتك محفوظة بشكل آمن ولا نشاركها مع أي جهة خارجية دون موافقتك الصريحة.
          </p>
          <ul className="space-y-2 text-sm text-white/80">
            <li className="flex items-start gap-2">
              <span className="text-[#f0ed59] mt-1">•</span>
              <span>لا نبيع بياناتك الشخصية أبداً</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#f0ed59] mt-1">•</span>
              <span>نستخدم التشفير لحماية معلوماتك</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#f0ed59] mt-1">•</span>
              <span>يمكنك حذف حسابك وبياناتك في أي وقت</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#f0ed59] mt-1">•</span>
              <span>نلتزم بقوانين حماية البيانات المحلية والدولية</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Contact for Privacy */}
      <div className="px-4 pb-6">
        <div className="bg-white rounded-2xl p-5 border-2 border-[#081e38]/10">
          <h3 className="text-gray-900 font-bold mb-3">لديك أسئلة عن الخصوصية؟</h3>
          <p className="text-gray-700 text-sm mb-4">
            إذا كان لديك أي أسئلة أو استفسارات بخصوص سياسة الخصوصية، يمكنك التواصل معنا:
          </p>
          <div className="space-y-2 text-sm">
            <p className="text-gray-600">
              <strong className="text-gray-900">البريد الإلكتروني:</strong> privacy@sarlabarsouf.shop
            </p>
            <p className="text-gray-600">
              <strong className="text-gray-900">الهاتف:</strong> +966 50 123 4567
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}