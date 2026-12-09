import { Order } from '../App';
import { Heart, Home, GraduationCap, Stethoscope, Scissors, Calendar, Clock, MapPin, ChevronLeft, CheckCircle, XCircle, AlertCircle, RotateCcw, Shield, ShieldCheck, Camera, Navigation, Bell } from 'lucide-react';

interface OrderHistoryProps {
  orders: Order[];
  onReorder: (order: Order) => void;
}

export function OrderHistory({ orders, onReorder }: OrderHistoryProps) {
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
      default: return <Shield className="w-5 h-5" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'pending':
        return (
          <div className="flex items-center gap-1 bg-yellow-100 text-yellow-700 px-3 py-1 rounded-lg">
            <AlertCircle className="w-4 h-4" />
            <span className="text-xs font-medium">قيد الانتظار</span>
          </div>
        );
      case 'in-progress':
        return (
          <div className="flex items-center gap-1 bg-blue-100 text-blue-700 px-3 py-1 rounded-lg">
            <Clock className="w-4 h-4" />
            <span className="text-xs font-medium">قيد التنفيذ</span>
          </div>
        );
      case 'completed':
        return (
          <div className="flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1 rounded-lg">
            <CheckCircle className="w-4 h-4" />
            <span className="text-xs font-medium">مكتمل</span>
          </div>
        );
      case 'cancelled':
        return (
          <div className="flex items-center gap-1 bg-red-100 text-red-700 px-3 py-1 rounded-lg">
            <XCircle className="w-4 h-4" />
            <span className="text-xs font-medium">ملغي</span>
          </div>
        );
    }
  };

  const sortedOrders = [...orders].sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return dateB.getTime() - dateA.getTime();
  });

  const pendingOrders = sortedOrders.filter(o => o.status === 'pending' || o.status === 'in-progress');
  const completedOrders = sortedOrders.filter(o => o.status === 'completed');
  const cancelledOrders = sortedOrders.filter(o => o.status === 'cancelled');

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-gray-100 to-gray-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#081e38] via-[#0a2545] to-[#0c2d52] px-4 py-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-[#f0ed59] rounded-2xl flex items-center justify-center">
            <Calendar className="w-6 h-6 text-[#081e38]" />
          </div>
          <div>
            <h1 className="text-white font-bold text-xl">سجل الحجوزات</h1>
            <p className="text-white/70 text-sm">جميع حجوزاتك في مكان واحد</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mt-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20">
            <div className="text-[#f0ed59] text-2xl font-bold">{orders.length}</div>
            <div className="text-white/70 text-xs">إجمالي</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20">
            <div className="text-[#f0ed59] text-2xl font-bold">{pendingOrders.length}</div>
            <div className="text-white/70 text-xs">نشطة</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20">
            <div className="text-[#f0ed59] text-2xl font-bold">{completedOrders.length}</div>
            <div className="text-white/70 text-xs">مكتملة</div>
          </div>
        </div>
      </div>

      {/* Orders List */}
      <div className="px-4 space-y-6 py-6">
        {/* Pending/In-Progress Orders */}
        {pendingOrders.length > 0 && (
          <div>
            <h2 className="text-gray-900 font-bold mb-3 flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#f0ed59]" />
              الحجوزات النشطة ({pendingOrders.length})
            </h2>
            <div className="space-y-3">
              {pendingOrders.map((order) => (
                <div key={order.id} className="bg-white rounded-2xl border-2 border-[#081e38]/10 hover:border-[#f0ed59] p-4 transition-all">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#081e38] to-[#0a2545] rounded-xl flex items-center justify-center flex-shrink-0 text-white">
                      {getServiceIcon(order.serviceType)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-gray-900 font-bold">{getServiceName(order.serviceType)}</h3>
                          <p className="text-sm text-gray-600 mt-1">{order.details}</p>
                        </div>
                        {getStatusBadge(order.status)}
                      </div>
                      
                      <div className="space-y-2 mt-3">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Calendar className="w-4 h-4 text-[#f0ed59]" />
                          <span>{order.date}</span>
                          <Clock className="w-4 h-4 text-[#f0ed59] mr-3" />
                          <span>{order.time}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <MapPin className="w-4 h-4 text-[#f0ed59]" />
                          <span className="truncate">{order.address}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
                        <span className="text-[#081e38] font-bold text-lg">{order.price} ر.س</span>
                        <button className="text-[#081e38] hover:text-[#0a2545] text-sm flex items-center gap-1 transition-colors">
                          <span>التفاصيل</span>
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Completed Orders */}
        {completedOrders.length > 0 && (
          <div>
            <h2 className="text-gray-900 font-bold mb-3 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              الحجوزات المكتملة ({completedOrders.length})
            </h2>
            <div className="space-y-3">
              {completedOrders.map((order) => (
                <div key={order.id} className="bg-white rounded-2xl border border-green-100 p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0 text-green-600">
                      {getServiceIcon(order.serviceType)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-gray-900 font-bold">{getServiceName(order.serviceType)}</h3>
                          <p className="text-sm text-gray-600 mt-1">{order.details}</p>
                        </div>
                        {getStatusBadge(order.status)}
                      </div>
                      
                      <div className="flex items-center gap-2 text-sm text-gray-600 mt-2">
                        <Calendar className="w-4 h-4" />
                        <span>{order.date}</span>
                        <Clock className="w-4 h-4 mr-3" />
                        <span>{order.time}</span>
                      </div>

                      <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
                        <span className="text-gray-900 font-bold">{order.price} ر.س</span>
                        <button 
                          onClick={() => onReorder(order)}
                          className="text-[#081e38] hover:text-[#0a2545] text-sm flex items-center gap-1 transition-colors"
                        >
                          <RotateCcw className="w-4 h-4" />
                          <span>إعادة ��لحجز</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Cancelled Orders */}
        {cancelledOrders.length > 0 && (
          <div>
            <h2 className="text-gray-900 font-bold mb-3 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-red-500" />
              الحجوزات الملغية ({cancelledOrders.length})
            </h2>
            <div className="space-y-3">
              {cancelledOrders.map((order) => (
                <div key={order.id} className="bg-white rounded-2xl border border-red-100 p-4 opacity-60">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0 text-red-600">
                      {getServiceIcon(order.serviceType)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-gray-900 font-bold">{getServiceName(order.serviceType)}</h3>
                          <p className="text-sm text-gray-600 mt-1">{order.details}</p>
                        </div>
                        {getStatusBadge(order.status)}
                      </div>
                      
                      <div className="flex items-center gap-2 text-sm text-gray-600 mt-2">
                        <Calendar className="w-4 h-4" />
                        <span>{order.date}</span>
                      </div>

                      <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
                        <span className="text-gray-600 font-medium">{order.price} ر.س</span>
                        <button 
                          onClick={() => onReorder(order)}
                          className="text-[#081e38] hover:text-[#0a2545] text-sm flex items-center gap-1 transition-colors"
                        >
                          <RotateCcw className="w-4 h-4" />
                          <span>حجز مرة أخرى</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {orders.length === 0 && (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-gray-900 font-bold text-lg mb-2">لا توجد حجوزات بعد</h3>
            <p className="text-gray-600 text-sm">ابدأ بحجز خدمة حراسة ليلية لمحلك</p>
          </div>
        )}
      </div>
    </div>
  );
}