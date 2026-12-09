import { ServiceType } from '../App';
import { Shield, ShieldCheck, Camera, Navigation, Bell, ChevronRight } from 'lucide-react';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services = [
    {
      type: 'night-guard' as ServiceType,
      icon: Shield,
      title: 'حراسة ليلية عادية',
      description: 'حارس واحد طوال الليل لحماية محلك',
      price: 'من 300 ر.س',
      duration: '8-12 ساعة',
      features: ['حارس مدرب', 'تقرير يومي', 'خدمة 24/7'],
      color: 'from-[#081e38] to-[#0a2545]'
    },
    {
      type: 'intensive-guard' as ServiceType,
      icon: ShieldCheck,
      title: 'حراسة مشددة',
      description: 'فريق من 2-3 حراس للمحلات الكبيرة والحساسة',
      price: 'من 500 ر.س',
      duration: '8-12 ساعة',
      features: ['فريق متكامل', 'حراسة مستمرة', 'تأمين شامل'],
      color: 'from-[#0a2545] to-[#0c2d52]'
    },
    {
      type: 'camera-guard' as ServiceType,
      icon: Camera,
      title: 'حراسة مع كاميرات',
      description: 'حارس مع نظام مراقبة بالكاميرات وتسجيل',
      price: 'من 400 ر.س',
      duration: '8-12 ساعة',
      features: ['كاميرات مراقبة', 'تسجيل فيديو', 'مراقبة عن بعد'],
      color: 'from-[#0c2d52] to-[#081e38]'
    },
    {
      type: 'patrol-guard' as ServiceType,
      icon: Navigation,
      title: 'دوريات أمنية',
      description: 'دوريات منتظمة كل ساعة طوال الليل',
      price: 'من 450 ر.س',
      duration: '8-12 ساعة',
      features: ['جولات دورية', 'تفتيش شامل', 'تقارير مفصلة'],
      color: 'from-[#081e38] to-[#0c2d52]'
    },
    {
      type: 'alarm-guard' as ServiceType,
      icon: Bell,
      title: 'حراسة مع إنذار',
      description: 'حارس مع نظام إنذار متطور وتنبيهات فورية',
      price: 'من 350 ر.س',
      duration: '8-12 ساعة',
      features: ['نظام إنذار', 'تنبيهات فورية', 'استجابة سريعة'],
      color: 'from-[#0a2545] to-[#081e38]'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-gray-100 to-gray-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#081e38] via-[#0a2545] to-[#0c2d52] px-4 py-8 sticky top-0 z-10">
        <div className="text-center mb-2">
          <div className="w-16 h-16 bg-[#f0ed59] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-2xl">
            <span className="text-3xl">🛡️</span>
          </div>
          <h1 className="text-white text-2xl font-bold mb-2">اختر خدمة الحراسة</h1>
          <p className="text-white/80 text-sm">خدمات حراسة احترافية لحماية محلك</p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="px-4 py-6 space-y-4">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <button
              key={service.type}
              onClick={() => onSelectService(service.type)}
              className="w-full bg-white rounded-2xl overflow-hidden border-2 border-[#081e38]/10 hover:border-[#f0ed59] transition-all group hover:shadow-xl"
            >
              <div className={`bg-gradient-to-br ${service.color} p-5`}>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-12 h-12 bg-[#f0ed59] rounded-xl flex items-center justify-center">
                        <Icon className="w-6 h-6 text-[#081e38]" />
                      </div>
                      <div className="text-right">
                        <h3 className="text-white font-bold text-lg">{service.title}</h3>
                        <p className="text-[#f0ed59] text-sm font-medium">{service.price}</p>
                      </div>
                    </div>
                    <p className="text-white/90 text-sm mb-3">{service.description}</p>
                    <div className="flex items-center gap-2 text-white/80 text-xs">
                      <span className="bg-white/20 px-3 py-1 rounded-lg">{service.duration}</span>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-white/50 group-hover:text-[#f0ed59] group-hover:translate-x-1 transition-all" />
                </div>
              </div>

              {/* Features */}
              <div className="p-4 bg-gray-50">
                <div className="grid grid-cols-3 gap-2">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="text-center">
                      <div className="bg-white rounded-lg p-2 border border-[#081e38]/10">
                        <p className="text-[#081e38] text-xs font-medium">{feature}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Info Banner */}
      <div className="px-4 pb-6">
        <div className="bg-gradient-to-r from-[#f0ed59] to-[#e0dd49] rounded-2xl p-5">
          <h3 className="text-[#081e38] font-bold mb-2">✨ لماذا تختارنا؟</h3>
          <ul className="space-y-2 text-[#081e38] text-sm">
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-[#081e38] rounded-full"></div>
              <span>حراس مدربون ومعتمدون</span>
            </li>
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-[#081e38] rounded-full"></div>
              <span>خدمة 24/7 طوال أيام الأسبوع</span>
            </li>
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-[#081e38] rounded-full"></div>
              <span>تقارير يومية مفصلة</span>
            </li>
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-[#081e38] rounded-full"></div>
              <span>تأمين شامل على المحل</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
