import { useState, useEffect } from 'react';
import { ServiceType, Order } from '../App';
import { Shield, ShieldCheck, Camera, Navigation, Bell, Minus, Plus, Calendar, Clock, MapPin, FileText, Check, ChevronRight, Heart } from 'lucide-react';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Omit<Order, 'id' | 'status'>) => void;
  onCancel: () => void;
}

export function OrderForm({ serviceType, onSubmit, onCancel }: OrderFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    address: '',
    pickupLocation: '',
    details: '',
    numberOfPeople: 1,
    duration: '',
    notes: '',
    price: 0
  });

  const serviceName = 
    serviceType === 'night-guard' ? 'حراسة ليلية' : 
    serviceType === 'intensive-guard' ? 'حراسة مشددة' : 
    serviceType === 'camera-guard' ? 'حراسة مع كاميرات' :
    serviceType === 'patrol-guard' ? 'دوريات أمنية' :
    'حراسة مع إنذار';

  const getServiceIcon = () => {
    switch (serviceType) {
      case 'night-guard':
        return <Shield className="w-8 h-8 text-white" />;
      case 'intensive-guard':
        return <ShieldCheck className="w-8 h-8 text-white" />;
      case 'camera-guard':
        return <Camera className="w-8 h-8 text-white" />;
      case 'patrol-guard':
        return <Navigation className="w-8 h-8 text-white" />;
      case 'alarm-guard':
        return <Bell className="w-8 h-8 text-white" />;
      default:
        return <Shield className="w-8 h-8 text-white" />;
    }
  };

  const durations = 
    serviceType === 'night-guard' ? ['8 ساعات', '10 ساعات', '12 ساعة'] :
    serviceType === 'intensive-guard' ? ['8 ساعات', '10 ساعات', '12 ساعة'] :
    serviceType === 'camera-guard' ? ['8 ساعات', '10 ساعات', '12 ساعة'] :
    serviceType === 'patrol-guard' ? ['8 ساعات', '10 ساعات', '12 ساعة'] :
    ['8 ساعات', '10 ساعات', '12 ساعة'];

  const calculatePrice = () => {
    let basePrice = 0;
    
    if (serviceType === 'night-guard') {
      basePrice = 300;
      if (formData.duration === '10 ساعات') basePrice = 350;
      if (formData.duration === '12 ساعة') basePrice = 400;
    } else if (serviceType === 'intensive-guard') {
      basePrice = 500;
      if (formData.duration === '10 ساعات') basePrice = 600;
      if (formData.duration === '12 ساعة') basePrice = 700;
    } else if (serviceType === 'camera-guard') {
      basePrice = 400;
      if (formData.duration === '10 ساعات') basePrice = 450;
      if (formData.duration === '12 ساعة') basePrice = 550;
    } else if (serviceType === 'patrol-guard') {
      basePrice = 450;
      if (formData.duration === '10 ساعات') basePrice = 500;
      if (formData.duration === '12 ساعة') basePrice = 600;
    } else if (serviceType === 'alarm-guard') {
      basePrice = 350;
      if (formData.duration === '10 ساعات') basePrice = 400;
      if (formData.duration === '12 ساعة') basePrice = 500;
    }

    const totalWithGuards = basePrice * formData.numberOfPeople;
    const vat = totalWithGuards * 0.15;
    return Math.round(totalWithGuards + vat);
  };

  useEffect(() => {
    setFormData(prev => ({ ...prev, price: calculatePrice() }));
  }, [formData.duration, formData.numberOfPeople]);

  const handleSubmit = () => {
    if (!formData.date || !formData.time || !formData.address || !formData.duration) {
      alert('يرجى ملء جميع الحقول المطلوبة');
      return;
    }

    onSubmit({
      serviceType,
      date: formData.date,
      time: formData.time,
      address: formData.address,
      pickupLocation: formData.pickupLocation,
      details: formData.details || `${serviceName} - ${formData.duration}`,
      numberOfPeople: formData.numberOfPeople,
      tourDuration: formData.duration,
      specialRequests: formData.notes,
      price: formData.price
    });
  };

  const steps = [
    { number: 1, title: 'التفاصيل الأساسية' },
    { number: 2, title: 'التاريخ والوقت' },
    { number: 3, title: 'المراجعة والتأكيد' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-gray-100 to-gray-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#081e38] via-[#0a2545] to-[#0c2d52] px-4 py-6 sticky top-0 z-10">
        <div className="flex items-center gap-3 mb-4">
          <button 
            onClick={onCancel}
            className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-white" />
          </button>
          <div className="flex-1">
            <h1 className="text-white font-bold text-lg">حجز خدمة {serviceName}</h1>
            <p className="text-white/70 text-sm">املأ البيانات لإتمام الحجز</p>
          </div>
          <div className="w-14 h-14 bg-[#f0ed59] rounded-2xl flex items-center justify-center">
            {getServiceIcon()}
          </div>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-between relative">
          <div className="absolute top-5 right-0 left-0 h-0.5 bg-white/20">
            <div 
              className="h-full bg-[#f0ed59] transition-all duration-300" 
              style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
            />
          </div>
          {steps.map((step) => (
            <div key={step.number} className="flex flex-col items-center z-10 relative">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                currentStep >= step.number 
                  ? 'bg-[#f0ed59] text-[#081e38]' 
                  : 'bg-white/10 text-white/50'
              }`}>
                {currentStep > step.number ? <Check className="w-5 h-5" /> : step.number}
              </div>
              <span className="text-xs text-white/70 mt-1 max-w-[80px] text-center">{step.title}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Form Content */}
      <div className="px-4 py-6 space-y-4">
        {currentStep === 1 && (
          <>
            {/* Number of Guards */}
            <div className="bg-white rounded-2xl p-5 border-2 border-[#081e38]/10">
              <label className="block text-gray-700 font-medium mb-3 flex items-center gap-2">
                <Heart className="w-5 h-5 text-[#f0ed59]" />
                عدد الحراس
              </label>
              <div className="flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setFormData({...formData, numberOfPeople: Math.max(1, formData.numberOfPeople - 1)})}
                  className="w-12 h-12 bg-[#081e38] hover:bg-[#0a2545] text-white rounded-xl flex items-center justify-center transition-colors"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <div className="text-4xl font-bold text-[#081e38] w-20 text-center">
                  {formData.numberOfPeople}
                </div>
                <button
                  type="button"
                  onClick={() => setFormData({...formData, numberOfPeople: formData.numberOfPeople + 1})}
                  className="w-12 h-12 bg-[#081e38] hover:bg-[#0a2545] text-white rounded-xl flex items-center justify-center transition-colors"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Duration */}
            <div className="bg-white rounded-2xl p-5 border-2 border-[#081e38]/10">
              <label className="block text-gray-700 font-medium mb-3 flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#f0ed59]" />
                مدة الخدمة
              </label>
              <div className="grid grid-cols-1 gap-3">
                {durations.map((duration) => (
                  <button
                    key={duration}
                    type="button"
                    onClick={() => setFormData({...formData, duration})}
                    className={`p-4 rounded-xl border-2 transition-all text-right ${
                      formData.duration === duration
                        ? 'border-[#f0ed59] bg-[#f0ed59]/10'
                        : 'border-gray-200 hover:border-[#081e38]/20'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-gray-900">{duration}</span>
                      {formData.duration === duration && (
                        <Check className="w-5 h-5 text-[#f0ed59]" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Address */}
            <div className="bg-white rounded-2xl p-5 border-2 border-[#081e38]/10">
              <label className="block text-gray-700 font-medium mb-3 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#f0ed59]" />
                عنوان الخدمة
              </label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
                placeholder="أدخل عنوان المنزل أو موقع الخدمة"
                className="w-full bg-[#081e38]/5 rounded-xl py-4 px-4 border-2 border-[#081e38]/10 focus:border-[#f0ed59] focus:outline-none transition-all"
              />
            </div>

            {/* Details */}
            <div className="bg-white rounded-2xl p-5 border-2 border-[#081e38]/10">
              <label className="block text-gray-700 font-medium mb-3 flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#f0ed59]" />
                تفاصيل إضافية (اختياري)
              </label>
              <textarea
                value={formData.details}
                onChange={(e) => setFormData({...formData, details: e.target.value})}
                placeholder="أي ملاحظات خاصة عن المحل التجاري أو المنطقة؟"
                rows={3}
                className="w-full bg-[#081e38]/5 rounded-xl py-4 px-4 border-2 border-[#081e38]/10 focus:border-[#f0ed59] focus:outline-none transition-all resize-none"
              />
            </div>
          </>
        )}

        {currentStep === 2 && (
          <>
            {/* Date */}
            <div className="bg-white rounded-2xl p-5 border-2 border-[#081e38]/10">
              <label className="block text-gray-700 font-medium mb-3 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#f0ed59]" />
                تاريخ الخدمة
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
                min={new Date().toISOString().split('T')[0]}
                className="w-full bg-[#081e38]/5 rounded-xl py-4 px-4 border-2 border-[#081e38]/10 focus:border-[#f0ed59] focus:outline-none transition-all"
              />
            </div>

            {/* Time */}
            <div className="bg-white rounded-2xl p-5 border-2 border-[#081e38]/10">
              <label className="block text-gray-700 font-medium mb-3 flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#f0ed59]" />
                وقت الخدمة
              </label>
              <input
                type="time"
                value={formData.time}
                onChange={(e) => setFormData({...formData, time: e.target.value})}
                className="w-full bg-[#081e38]/5 rounded-xl py-4 px-4 border-2 border-[#081e38]/10 focus:border-[#f0ed59] focus:outline-none transition-all"
              />
            </div>

            {/* Notes */}
            <div className="bg-white rounded-2xl p-5 border-2 border-[#081e38]/10">
              <label className="block text-gray-700 font-medium mb-3 flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#f0ed59]" />
                ملاحظات خاصة (اختياري)
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
                placeholder="أي ملاحظات أو احتياجات خاصة؟"
                rows={3}
                className="w-full bg-[#081e38]/5 rounded-xl py-4 px-4 border-2 border-[#081e38]/10 focus:border-[#f0ed59] focus:outline-none transition-all resize-none"
              />
            </div>
          </>
        )}

        {currentStep === 3 && (
          <>
            {/* Summary */}
            <div className="bg-gradient-to-br from-[#081e38] to-[#0a2545] rounded-2xl p-6 text-white">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Check className="w-5 h-5 text-[#f0ed59]" />
                ملخص الحجز
              </h3>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between py-2 border-b border-white/10">
                  <span className="text-white/70">الخدمة:</span>
                  <span className="font-medium">{serviceName}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-white/10">
                  <span className="text-white/70">عدد الحراس:</span>
                  <span className="font-medium">{formData.numberOfPeople}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-white/10">
                  <span className="text-white/70">المدة:</span>
                  <span className="font-medium">{formData.duration}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-white/10">
                  <span className="text-white/70">التاريخ:</span>
                  <span className="font-medium">{formData.date}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-white/10">
                  <span className="text-white/70">الوقت:</span>
                  <span className="font-medium">{formData.time}</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-white/70">العنوان:</span>
                  <span className="font-medium text-sm">{formData.address}</span>
                </div>
              </div>
            </div>

            {/* Price Breakdown */}
            <div className="bg-white rounded-2xl p-5 border-2 border-[#f0ed59]">
              <h3 className="text-gray-900 font-bold mb-4">تفاصيل السعر</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-gray-600">
                  <span>السعر الأساسي:</span>
                  <span>{Math.round(formData.price / 1.15)} ر.س</span>
                </div>
                <div className="flex items-center justify-between text-gray-600">
                  <span>ضريبة القيمة المضافة (15%):</span>
                  <span>{Math.round(formData.price - (formData.price / 1.15))} ر.س</span>
                </div>
                <div className="border-t-2 border-gray-200 pt-2 mt-2">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-900 font-bold text-lg">المجموع الكلي:</span>
                    <span className="text-[#081e38] font-bold text-2xl">{formData.price} ر.س</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 p-3 bg-[#f0ed59]/20 rounded-xl">
                <p className="text-sm text-gray-700 text-center">
                  💰 الدفع نقداً عند تقديم الدمة
                </p>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/40 backdrop-blur-sm border-t border-[#081e38]/10 px-4 py-4 max-w-md mx-auto">
        <div className="flex gap-3">
          {currentStep > 1 && (
            <button
              onClick={() => setCurrentStep(currentStep - 1)}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-4 rounded-xl font-medium transition-all"
            >
              السابق
            </button>
          )}
          {currentStep < 3 ? (
            <button
              onClick={() => setCurrentStep(currentStep + 1)}
              className="flex-1 bg-gradient-to-r from-[#081e38] to-[#0a2545] hover:from-[#0a2545] hover:to-[#0c2d52] text-white py-4 rounded-xl font-medium transition-all shadow-lg"
            >
              التالي
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="flex-1 bg-gradient-to-r from-[#f0ed59] to-[#e0dd49] hover:from-[#e0dd49] hover:to-[#d0cd39] text-[#081e38] py-4 rounded-xl font-medium transition-all shadow-lg flex items-center justify-center gap-2"
            >
              <Check className="w-5 h-5" />
              تأكيد الحجز
            </button>
          )}
        </div>
      </div>
    </div>
  );
}