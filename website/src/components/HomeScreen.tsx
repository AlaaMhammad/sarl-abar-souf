import { Order } from '../App';
import { Clock, MapPin, ArrowRight, Calendar, Phone, Star, Shield, ShieldCheck, Camera, Navigation, Bell, CheckCircle } from 'lucide-react';

interface HomeScreenProps {
  onSelectService: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  orders: Order[];
}

export function HomeScreen({ onSelectService, onViewHistory, orders }: HomeScreenProps) {
  const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'in-progress');
  const completedOrders = orders.filter(o => o.status === 'completed');

  const getServiceName = (serviceType: string) => {
    switch(serviceType) {
      case 'night-guard': return 'حراسة ليلية';
      case 'intensive-guard': return 'حراسة مشددة';
      case 'camera-guard': return 'حراسة مع كاميرات';
      case 'patrol-guard': return 'دوريات أمنية';
      case 'alarm-guard': return 'حراسة مع إنذار';
      default: return 'خدمة حراسة';
    }
  };

  const getServiceIcon = (serviceType: string) => {
    switch(serviceType) {
      case 'night-guard': return <Shield className="w-5 h-5" />;
      case 'intensive-guard': return <ShieldCheck className="w-5 h-5" />;
      case 'camera-guard': return <Camera className="w-5 h-5" />;
      case 'patrol-guard': return <Navigation className="w-5 h-5" />;
      case 'alarm-guard': return <Bell className="w-5 h-5" />;
      default: return <span className="text-2xl">🛡️</span>;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-gray-100 to-gray-50 pb-24" dir="rtl">
      {/* Compact Header */}
      <div className="bg-white/40 backdrop-blur-sm border-b border-[#081e38]/10 sticky top-0 z-20">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#f0ed59] to-[#e0dd49] rounded-lg flex items-center justify-center">
                <span className="text-2xl">🛡️</span>
              </div>
              <div>
                <h1 className="text-gray-900 text-lg">SARL ABAR SOUF</h1>
                <p className="text-xs text-gray-500">حراسة ليلية للمحلات</p>
              </div>
            </div>
            <a 
              href="tel:+966501234567"
              className="w-10 h-10 bg-[#f0ed59]/20 rounded-lg flex items-center justify-center hover:bg-[#f0ed59]/30 transition-colors"
            >
              <Phone className="w-5 h-5 text-[#081e38]" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 space-y-5 pt-5">
        {/* Hero Banner */}
        <div className="relative bg-gradient-to-br from-[#081e38] via-[#0a2545] to-[#0c2d52] rounded-lg overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#grid)" />
            </svg>
          </div>
          
          <div className="relative p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h2 className="text-white text-xl font-bold mb-2">حماية محلك التجاري! 🛡️</h2>
                <p className="text-white/80 text-sm mb-4">
                  خدمات حراسة احترافية • أمان وحماية على مدار الساعة
                </p>
                <button 
                  onClick={onSelectService}
                  className="bg-[#f0ed59] hover:bg-[#e0dd49] text-[#081e38] px-6 py-3 rounded-xl flex items-center gap-2 font-medium transition-all shadow-lg hover:shadow-xl group"
                >
                  <span>احجز خدمة الآن</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-3 mt-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20">
                <div className="text-[#f0ed59] text-2xl font-bold">{orders.length}</div>
                <div className="text-white/70 text-xs">إجمالي الحجوزات</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20">
                <div className="text-[#f0ed59] text-2xl font-bold">{completedOrders.length}</div>
                <div className="text-white/70 text-xs">حجوزات مكتملة</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20">
                <div className="text-[#f0ed59] text-2xl font-bold">{pendingOrders.length}</div>
                <div className="text-white/70 text-xs">قيد التنفيذ</div>
              </div>
            </div>
          </div>
        </div>

        {/* Pending Orders */}
        {pendingOrders.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-gray-900 font-bold flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#f0ed59]" />
                الحجوزات النشطة
              </h3>
              <button 
                onClick={onViewHistory}
                className="text-[#081e38] text-sm hover:text-[#0a2545] transition-colors flex items-center gap-1"
              >
                <span>عرض الكل</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              {pendingOrders.slice(0, 3).map((order) => (
                <div key={order.id} className="bg-white rounded-lg border-2 border-[#081e38]/10 hover:border-[#f0ed59] p-4 transition-all">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#081e38] to-[#0a2545] rounded-xl flex items-center justify-center flex-shrink-0 text-white">
                      {getServiceIcon(order.serviceType)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="text-gray-900 font-medium">{getServiceName(order.serviceType)}</h4>
                          <p className="text-xs text-gray-500 mt-0.5">{order.details}</p>
                        </div>
                        <div className={`px-2 py-1 rounded-lg text-xs font-medium flex-shrink-0 ${
                          order.status === 'pending' 
                            ? 'bg-yellow-100 text-yellow-700' 
                            : 'bg-blue-100 text-blue-700'
                        }`}>
                          {order.status === 'pending' ? 'قيد الانتظار' : 'قيد التنفيذ'}
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3 text-xs text-gray-600">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{order.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{order.time}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <span className="text-[#081e38] font-bold">{order.price} ر.س</span>
                        <button className="text-[#081e38] text-xs hover:text-[#0a2545] transition-colors flex items-center gap-1">
                          <span>التفاصيل</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div>
          <h3 className="text-gray-900 font-bold mb-3">الخدمات السريعة</h3>
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={onSelectService}
              className="bg-gradient-to-br from-[#081e38] to-[#0a2545] rounded-xl p-4 text-right hover:shadow-lg transition-all group"
            >
              <div className="w-10 h-10 bg-[#f0ed59] rounded-lg flex items-center justify-center mb-3">
                <Shield className="w-5 h-5 text-[#081e38]" />
              </div>
              <h4 className="text-white font-medium mb-1">حراسة ليلية</h4>
              <p className="text-white/70 text-xs">حارس مدرب طوال الليل</p>
            </button>

            <button 
              onClick={onSelectService}
              className="bg-gradient-to-br from-[#0a2545] to-[#0c2d52] rounded-xl p-4 text-right hover:shadow-lg transition-all group"
            >
              <div className="w-10 h-10 bg-[#f0ed59] rounded-lg flex items-center justify-center mb-3">
                <ShieldCheck className="w-5 h-5 text-[#081e38]" />
              </div>
              <h4 className="text-white font-medium mb-1">حراسة مشددة</h4>
              <p className="text-white/70 text-xs">فريق متكامل</p>
            </button>

            <button 
              onClick={onSelectService}
              className="bg-gradient-to-br from-[#0c2d52] to-[#081e38] rounded-xl p-4 text-right hover:shadow-lg transition-all group"
            >
              <div className="w-10 h-10 bg-[#f0ed59] rounded-lg flex items-center justify-center mb-3">
                <Camera className="w-5 h-5 text-[#081e38]" />
              </div>
              <h4 className="text-white font-medium mb-1">مع كاميرات</h4>
              <p className="text-white/70 text-xs">مراقبة وتسجيل</p>
            </button>

            <button 
              onClick={onSelectService}
              className="bg-gradient-to-br from-[#081e38] to-[#0c2d52] rounded-xl p-4 text-right hover:shadow-lg transition-all group"
            >
              <div className="w-10 h-10 bg-[#f0ed59] rounded-lg flex items-center justify-center mb-3">
                <Navigation className="w-5 h-5 text-[#081e38]" />
              </div>
              <h4 className="text-white font-medium mb-1">دوريات أمنية</h4>
              <p className="text-white/70 text-xs">جولات منتظمة</p>
            </button>
          </div>
        </div>

        {/* Recent Completed Orders */}
        {completedOrders.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-gray-900 font-bold flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                آخر الحجوزات المكتملة
              </h3>
            </div>

            <div className="space-y-2">
              {completedOrders.slice(0, 2).map((order) => (
                <div key={order.id} className="bg-white rounded-lg border border-green-100 p-3 flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0 text-green-600">
                    {getServiceIcon(order.serviceType)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-gray-900 font-medium text-sm">{getServiceName(order.serviceType)}</h4>
                    <p className="text-xs text-gray-500">{order.date}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-sm font-medium text-gray-700">{order.price} ر.س</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
