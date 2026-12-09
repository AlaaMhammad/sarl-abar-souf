import { User, FileText, CheckCircle, AlertTriangle, Phone, Mail, ArrowDown } from "lucide-react";
import step1Image from "figma:asset/fbee14e20296b53d8203d8be21b3e115e3ab1fdb.png";
import step2Image from "figma:asset/8bbf375ebcfb0f39e526107d1e6fd23e606e49e3.png";
import step3Image from "figma:asset/1a2747e32328f301185582dce5b0c9ae338c0e20.png";
import logoImage from "figma:asset/0de978a807ae03b1ff04b43bc2fc63f0661ee10b.png";

export function DeleteAccountGuide() {
  const steps = [
    {
      number: 1,
      icon: User,
      title: "اضغط على أيقونة الحساب",
      description: "في أسفل التطبيق، اضغط على أيقونة \"الحساب\" (أيقونة المستخدم في أقصى اليسار من شريط التنقل السفلي).",
      image: step1Image
    },
    {
      number: 2,
      icon: FileText,
      title: "اضغط على حذف الحساب",
      description: 'في صفحة الإعدادات، قم بالتمرير للأسفل تماماً بعد قسم "تواصل معنا" الأصفر وأسفل زر "تسجيل الخروج" الأزرق، ستجد زر "حذف الحساب" باللون الأحمر مع أيقونة سلة المهملات.',
      image: step2Image
    },
    {
      number: 3,
      icon: CheckCircle,
      title: "تأكيد حذف الحساب",
      description: 'ستظهر نافذة "تحذيرا" حمراء — اقرأ التحذير الذي يوضح أنه "سيتم حذف البيانات التالية نهائياً: معلومات حسابك الشخصية، جميع حجوزاتك السابقة، سجل الخدمات السابقة، إعداداتك وتفضيلاتك" ثم اضغط على زر "تأكيد الحذف" الأحمر.',
      image: step3Image
    }
  ];

  return (
    <div className="min-h-screen" dir="rtl" style={{ background: 'linear-gradient(to bottom, #e8eef5, #f5f5f5)' }}>
      {/* Header */}
      <div className="text-white py-16 px-4" style={{ background: 'linear-gradient(to right, #1e3a5f, #2d4a6f, #1e3a5f)' }}>
        <div className="max-w-6xl mx-auto text-center">
          <img 
            src={logoImage} 
            alt="SARL ABAR SOUF Logo" 
            className="w-40 h-40 mx-auto mb-6 object-contain rounded-2xl shadow-2xl"
          />
          <h1 className="text-4xl mb-2">حذف الحساب على التطبيق</h1>
          <h2 className="text-3xl">SARL ABAR SOUF</h2>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Warning Banner */}
        <div className="bg-red-50 p-6 rounded-lg mb-12 flex gap-4" style={{ borderRight: '4px solid #dc2626' }}>
          <AlertTriangle className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: '#dc2626' }} />
          <div>
            <h3 className="text-lg mb-2" style={{ color: '#991b1b' }}>تحذير هام</h3>
            <p className="text-red-800">
              حذف حسابك إجراء نهائي ولا يمكن التراجع عنه. سيتم حذف جميع معلومات حسابك الشخصية وحجوزاتك وسجل الخدمات بشكل دائم من SARL ABAR SOUF.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-12">
          {steps.map((step, index) => (
            <div key={step.number}>
              <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Content Side */}
                  <div className="order-2 md:order-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 text-white rounded-full flex items-center justify-center text-2xl flex-shrink-0 shadow-lg" style={{ background: 'linear-gradient(to bottom right, #1e3a5f, #2d4a6f)' }}>
                        {step.number}
                      </div>
                      <step.icon className="w-10 h-10" style={{ color: '#1e3a5f' }} />
                    </div>
                    <h3 className="text-3xl text-gray-800 mb-4">{step.title}</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Image Side */}
                  <div className="order-1 md:order-2">
                    <div className="relative">
                      <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-4 shadow-inner">
                        <img 
                          src={step.image} 
                          alt={`الخطوة ${step.number}`}
                          className="w-full h-auto rounded-xl shadow-lg"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Arrow between steps */}
              {index < steps.length - 1 && (
                <div className="flex justify-center my-8">
                  <ArrowDown className="w-10 h-10 animate-bounce" style={{ color: '#1e3a5f' }} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}