import { ChevronRight, MessageCircle, Phone, Mail, Clock, HelpCircle, ChevronDown } from 'lucide-react';
import { useState } from 'react';

interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: 'كيف أحجز خدمة حراسة ليلية؟',
      answer: 'يمكنك حجز خدمة بسهولة من خلال الضغط على "حجز خدمة" من الصفحة الرئيسية، ثم اختيار نوع الخدمة المطلوبة (حراسة عادية، مشددة، مع كاميرات، دوريات، أو مع إنذار)، وإدخال التفاصيل المطلوبة مثل العنوان والتاريخ ووقت البدء.'
    },
    {
      question: 'ما هي طرق الدفع المتاحة؟',
      answer: 'حالياً نوفر الدفع نقداً عند بداية الخدمة. يتم حساب المبلغ الإجمالي شاملاً ضريبة القيمة المضافة (15%) ويظهر لك قبل تأكيد الحجز.'
    },
    {
      question: 'هل يمكنني إلغاء أو تعديل الحجز؟',
      answer: 'نعم، يمكنك إلغاء أو تعديل حجزك من خلال قسم "حجوزاتي". يُرجى الإلغاء قبل 24 ساعة على الأقل من موعد الخدمة لتجنب أي رسوم.'
    },
    {
      question: 'ما أنواع المحلات التي تقدمون لها الحراسة؟',
      answer: 'نقدم خدماتنا لجميع أنواع المحلات التجارية بما في ذلك المحلات العامة، محلات المجوهرات، الصيدليات، المطاعم، ومراكز التسوق. فريقنا مدرب على حماية مختلف أنواع المنشآت التجارية.'
    },
    {
      question: 'هل الحراس مدربون ومؤهلون؟',
      answer: 'نعم، جميع حراسنا مدربون ومعتمدون ولديهم رخص أمنية رسمية. كما أننا نوفر تأميناً شاملاً على جميع خدماتنا.'
    },
    {
      question: 'ما الفرق بين الحراسة العادية والمشددة؟',
      answer: 'الحراسة العادية تشمل حارس واحد مدرب، بينما الحراسة المشددة تشمل فريقاً من 2-3 حراس مع تغطية أمنية أوسع وأكثر تفصيلاً، وهي مناسبة للمحلات الكبيرة والحساسة.'
    },
    {
      question: 'هل تقدمون تقارير عن الحراسة؟',
      answer: 'نعم، نقدم تقارير يومية مفصلة عن كل فترة حراسة تشمل أوقات الجولات، الملاحظات، وأي أحداث غير عادية. يتم إرسال التقارير عبر البريد الإلكتروني أو الواتساب.'
    },
    {
      question: 'كيف يمكنني متابعة الحراسة عن بعد؟',
      answer: 'في حالة اختيار خدمة الحراسة مع الكاميرات، يمكنك متابعة محلك عن بعد من خلال نظام المراقبة. كما نرسل لك تحديثات منتظمة عبر الرسائل.'
    },
    {
      question: 'ما هي ساعات عمل الحراسة؟',
      answer: 'نوفر خدمات الحراسة الليلية من الساعة 8 مساءً حتى 8 صباحاً. يمكنك اختيار المدة المناسبة (8، 10، أو 12 ساعة) حسب احتياجاتك.'
    },
    {
      question: 'ماذا يحدث في حالة الطوارئ؟',
      answer: 'في حالة أي طارئ، حراسنا مدربون على التعامل الفوري والتواصل مع الجهات المختصة (الشرطة، الدفاع المدني). كما سنتواصل معك فوراً لإبلاغك بالموقف.'
    }
  ];

  const contactMethods = [
    {
      icon: Phone,
      title: 'اتصل بنا',
      description: '+966 50 123 4567',
      color: 'from-[#081e38] to-[#0a2545]'
    },
    {
      icon: MessageCircle,
      title: 'واتساب',
      description: '+966 50 123 4567',
      color: 'from-[#0a2545] to-[#0c2d52]'
    },
    {
      icon: Mail,
      title: 'البريد الإلكتروني',
      description: 'info@sarlabarsouf.shop',
      color: 'from-[#0c2d52] to-[#081e38]'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-gray-100 to-gray-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#081e38] via-[#0a2545] to-[#0c2d52] px-4 py-6 sticky top-0 z-10">
        <div className="flex items-center gap-3 mb-4">
          <button 
            onClick={onBack}
            className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-white" />
          </button>
          <div className="flex-1">
            <h1 className="text-white font-bold text-xl">المساعدة والدعم</h1>
            <p className="text-white/70 text-sm">نحن هنا لمساعدتك</p>
          </div>
          <div className="w-12 h-12 bg-[#f0ed59] rounded-2xl flex items-center justify-center">
            <HelpCircle className="w-6 h-6 text-[#081e38]" />
          </div>
        </div>

        {/* Working Hours */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-[#f0ed59]" />
            <div>
              <p className="text-white font-medium text-sm">ساعات العمل</p>
              <p className="text-white/70 text-xs">متاحون 24/7 للحالات الطارئة</p>
              <p className="text-white/70 text-xs">خدمة العملاء: السبت - الخميس 8 صباحاً - 10 مساءً</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Methods */}
      <div className="px-4 py-6 space-y-3">
        <h2 className="text-gray-900 font-bold mb-4">تواصل معنا</h2>
        
        {contactMethods.map((method, index) => {
          const Icon = method.icon;
          return (
            <button
              key={index}
              className="w-full bg-white rounded-2xl p-4 flex items-center gap-4 hover:shadow-lg transition-all border-2 border-[#081e38]/10 hover:border-[#f0ed59]"
            >
              <div className={`w-12 h-12 bg-gradient-to-br ${method.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 text-right">
                <h3 className="text-gray-900 font-bold text-sm">{method.title}</h3>
                <p className="text-gray-500 text-xs mt-0.5">{method.description}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* FAQs */}
      <div className="px-4 pb-6">
        <h2 className="text-gray-900 font-bold mb-4">الأسئلة الشائعة</h2>
        
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl overflow-hidden border-2 border-[#081e38]/10 hover:border-[#f0ed59]/50 transition-all"
            >
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full p-4 flex items-start gap-3 text-right"
              >
                <div className="w-8 h-8 bg-[#f0ed59]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <HelpCircle className="w-5 h-5 text-[#081e38]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-gray-900 font-medium text-sm">{faq.question}</h3>
                </div>
                <ChevronDown 
                  className={`w-5 h-5 text-gray-400 transition-transform flex-shrink-0 ${
                    openFaq === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              
              {openFaq === index && (
                <div className="px-4 pb-4">
                  <div className="bg-gray-50 rounded-xl p-4 mr-11">
                    <p className="text-gray-700 text-sm leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Emergency Contact */}
      <div className="px-4 pb-6">
        <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-2xl p-5 text-white">
          <h3 className="font-bold mb-2 flex items-center gap-2">
            <Phone className="w-5 h-5" />
            حالات الطوارئ
          </h3>
          <p className="text-sm text-white/90 mb-3">
            للحالات الطارئة أثناء الحراسة، يرجى الاتصال على:
          </p>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center">
            <p className="font-bold text-lg">+966 50 123 4567</p>
            <p className="text-xs text-white/80 mt-1">متاح 24/7</p>
          </div>
        </div>
      </div>
    </div>
  );
}
