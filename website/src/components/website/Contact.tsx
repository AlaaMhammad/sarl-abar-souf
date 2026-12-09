import { Link } from 'react-router';
import { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle, ExternalLink, MessageCircle, Clock } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // هنا يمكن إضافة logic لإرسال البيانات إلى الخادم
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    
    // إعادة تعيين النموذج بعد 3 ثوانٍ
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      setIsSubmitted(false);
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#f0ed59] to-[#e0dd49] rounded-lg flex items-center justify-center">
                <span className="text-2xl">🛡️</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#081e38]">SARL ABAR SOUF</h1>
                <p className="text-xs text-gray-600">حراسة ليلية للمحلات</p>
              </div>
            </Link>
            <div className="hidden md:flex items-center gap-6">
              <Link to="/" className="text-gray-700 hover:text-[#081e38] transition-colors">الرئيسية</Link>
              <Link to="/blog" className="text-gray-700 hover:text-[#081e38] transition-colors">المدونة</Link>
              <Link to="/contact" className="text-[#081e38] font-bold">تواصل معنا</Link>
              <Link 
                to="/app" 
                className="bg-gradient-to-r from-[#081e38] to-[#0a2545] text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all"
              >
                دخول التطبيق
              </Link>
            </div>
            <Link 
              to="/app" 
              className="md:hidden bg-[#081e38] text-white px-4 py-2 rounded-lg text-sm"
            >
              دخول
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-[#081e38] via-[#0a2545] to-[#0c2d52]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              تواصل معنا
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              نحن هنا لمساعدتك! لا تتردد في التواصل معنا لأي استفسار أو طلب خدمة
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">معلومات التواصل</h2>
                
                <div className="space-y-4">
                  <a 
                    href="tel:+966501234567"
                    className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors group"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-[#081e38] to-[#0a2545] rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">الهاتف</h3>
                      <p className="text-gray-600 text-sm">+966 50 123 4567</p>
                      <p className="text-xs text-gray-500 mt-1">متاح 24/7</p>
                    </div>
                  </a>

                  <a 
                    href="mailto:info@sarlabarsouf.shop"
                    className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors group"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-[#081e38] to-[#0a2545] rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">البريد ا��إلكتروني</h3>
                      <p className="text-gray-600 text-sm">info@sarlabarsouf.shop</p>
                      <p className="text-xs text-gray-500 mt-1">نرد خلال 24 ساعة</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#081e38] to-[#0a2545] rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">العنوان</h3>
                      <p className="text-gray-600 text-sm">الرياض، المملكة العربية السعودية</p>
                      <p className="text-xs text-gray-500 mt-1">نغطي جميع مناطق المملكة</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#081e38] to-[#0a2545] rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">ساعات العمل</h3>
                      <p className="text-gray-600 text-sm">متاحون على مدار الساعة</p>
                      <p className="text-xs text-gray-500 mt-1">خدمة عملاء 24/7</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="bg-gradient-to-br from-[#081e38] to-[#0a2545] rounded-2xl p-6 shadow-lg text-white">
                <h3 className="text-xl font-bold mb-4">روابط مفيدة</h3>
                <div className="space-y-3">
                  <Link to="/" className="block hover:text-[#f0ed59] transition-colors">
                    → الصفحة الرئيسية
                  </Link>
                  <Link to="/blog" className="block hover:text-[#f0ed59] transition-colors">
                    → المدونة التقنية
                  </Link>
                  <Link to="/app" className="block hover:text-[#f0ed59] transition-colors">
                    → دخول التطبيق
                  </Link>
                  <a 
                    href="https://hoskadev.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-[#f0ed59] transition-colors"
                  >
                    → موقع Hoska Dev
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">أرسل رسالتك</h2>
                <p className="text-gray-600 mb-8">املأ النموذج وسنتواصل معك في أقرب وقت</p>

                {isSubmitted ? (
                  <div className="bg-green-50 border-2 border-green-200 rounded-xl p-8 text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      تم إرسال رسالتك بنجاح!
                    </h3>
                    <p className="text-gray-600">
                      شكراً لتواصلك معنا. سنرد عليك في أقرب وقت ممكن.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-gray-900 font-medium mb-2">
                          الاسم الكامل *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#f0ed59] focus:outline-none transition-colors"
                          placeholder="أدخل اسمك الكامل"
                        />
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-gray-900 font-medium mb-2">
                          رقم الهاتف *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#f0ed59] focus:outline-none transition-colors"
                          placeholder="+966 5X XXX XXXX"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-gray-900 font-medium mb-2">
                        البريد الإلكتروني *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#f0ed59] focus:outline-none transition-colors"
                        placeholder="example@email.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-gray-900 font-medium mb-2">
                        الموضوع *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#f0ed59] focus:outline-none transition-colors"
                      >
                        <option value="">اختر الموضوع</option>
                        <option value="service">استفسار عن الخدمات</option>
                        <option value="booking">طلب حجز</option>
                        <option value="complaint">شكوى أو اقتراح</option>
                        <option value="partnership">فرص الشراكة</option>
                        <option value="technical">مشكلة تقنية</option>
                        <option value="other">أخرى</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-gray-900 font-medium mb-2">
                        الرسالة *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#f0ed59] focus:outline-none transition-colors resize-none"
                        placeholder="اكتب رسالتك هنا..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-[#081e38] to-[#0a2545] text-white px-8 py-4 rounded-xl font-bold hover:shadow-2xl transition-all flex items-center justify-center gap-2 group"
                    >
                      <span>إرسال الرسالة</span>
                      <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>

                    <p className="text-sm text-gray-600 text-center">
                      بإرسال هذا النموذج، فإنك توافق على سياسة الخصوصية الخاصة بنا
                    </p>
                  </form>
                )}
              </div>

              {/* Developed by Hoska Dev */}
              <div className="mt-6 bg-gradient-to-r from-gray-50 to-white p-6 rounded-xl border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">
                      هل تحتاج إلى تطوير تطبيق مماثل؟
                    </h3>
                    <p className="text-sm text-gray-600">
                      تواصل مع Hoska Dev لتطوير تطبيقك الخاص
                    </p>
                  </div>
                  <a
                    href="https://hoskadev.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#081e38] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#0a2545] transition-colors flex items-center gap-2"
                  >
                    <span>تواصل معنا</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section (Optional - you can add Google Maps here) */}
      <section className="py-16 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">نغطي جميع مناطق المملكة</h2>
            <p className="text-xl text-gray-600">خدماتنا متاحة في جميع المدن السعودية</p>
          </div>
          <div className="bg-gray-100 rounded-2xl h-96 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">الرياض • جدة • الدمام • الخبر • وجميع المدن</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#081e38] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-white/70 mb-4">
              © 2024 SARL ABAR SOUF. جميع الحقوق محفوظة.
            </p>
            <div className="flex items-center justify-center gap-2">
              <span className="text-white/70">تطوير بواسطة</span>
              <a
                href="https://hoskadev.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#f0ed59] hover:text-[#e0dd49] font-bold flex items-center gap-1 transition-colors"
              >
                Hoska Dev
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
