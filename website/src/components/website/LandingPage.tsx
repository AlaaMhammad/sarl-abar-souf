import { Link } from 'react-router';
import { Shield, ShieldCheck, Camera, Navigation, Bell, Star, Download, MessageCircle, ArrowRight, Phone, Mail, MapPin, CheckCircle, Users, Clock, Award, ExternalLink, FileText } from 'lucide-react';

export function LandingPage() {
  const features = [
    { icon: Shield, title: 'حراسة ليلية محترفة', desc: 'حراس مدربون ومؤهلون لحماية محلك على مدار الساعة' },
    { icon: Camera, title: 'مراقبة بالكاميرات', desc: 'أنظمة مراقبة حديثة مع تسجيل عالي الجودة' },
    { icon: Bell, title: 'أنظمة إنذار متطورة', desc: 'تنبيهات فورية عند أي حركة مشبوهة' },
    { icon: Navigation, title: 'دوريات أمنية', desc: 'جولات منتظمة لفحص المكان والتأكد من سلامته' },
    { icon: Clock, title: 'خدمة 24/7', desc: 'متاحون دائماً لخدمتك في أي وقت' },
    { icon: Award, title: 'ضمان الجودة', desc: 'خدمة معتمدة وموثوقة مع ضمان الرضا التام' }
  ];

  const testimonials = [
    {
      name: 'أحمد العمري',
      role: 'صاحب محل مجوهرات',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      rating: 5,
      text: 'خدمة ممتازة وحراس محترفون جداً! شعرت بالأمان التام على محلي. أنصح الجميع بالتعامل معهم.'
    },
    {
      name: 'محمد السعيد',
      role: 'مالك سوبر ماركت',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      rating: 5,
      text: 'استخدمت خدمة الحراسة مع الكاميرات لمدة 6 أشهر، والنتيجة رائعة. لم أواجه أي مشكلة على الإطلاق!'
    },
    {
      name: 'خالد الحربي',
      role: 'صاحب صيدلية',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      rating: 5,
      text: 'التطبيق سهل الاستخدام والحجز سريع. الأسعار مناسبة والخدمة احترافية. شكراً لكم!'
    },
    {
      name: 'فيصل القحطاني',
      role: 'مالك محل إلكترونيات',
      avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop',
      rating: 5,
      text: 'أفضل شركة حراسة تعاملت معها. الحراس ملتزمون ومحترفون، والتطبيق يسهل عملية الحجز كثيراً.'
    }
  ];

  const stats = [
    { value: '500+', label: 'عميل راضٍ' },
    { value: '1000+', label: 'خدمة مكتملة' },
    { value: '24/7', label: 'دعم متواصل' },
    { value: '100%', label: 'ضمان الجودة' }
  ];

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#f0ed59] to-[#e0dd49] rounded-lg flex items-center justify-center">
                <span className="text-2xl">🛡️</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#081e38]">SARL ABAR SOUF</h1>
                <p className="text-xs text-gray-600">حراسة ليلية للمحلات</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <a href="#features" className="text-gray-700 hover:text-[#081e38] transition-colors">الخدمات</a>
              <a href="#testimonials" className="text-gray-700 hover:text-[#081e38] transition-colors">آراء العملاء</a>
              <Link to="/blog" className="text-gray-700 hover:text-[#081e38] transition-colors">المدونة</Link>
              <Link to="/contact" className="text-gray-700 hover:text-[#081e38] transition-colors">تواصل معنا</Link>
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
      <section className="pt-32 pb-20 bg-gradient-to-br from-[#081e38] via-[#0a2545] to-[#0c2d52] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="hero-grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#hero-grid)" />
          </svg>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <div className="inline-block bg-[#f0ed59]/20 border border-[#f0ed59]/30 rounded-full px-4 py-2 mb-6">
                <span className="text-[#f0ed59] text-sm font-medium">✨ الحل الأمثل لحماية محلك التجاري</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                حماية احترافية لمحلك التجاري
                <span className="text-[#f0ed59]"> على مدار الساعة</span>
              </h1>
              <p className="text-xl text-white/80 mb-8 leading-relaxed">
                خدمات حراسة ليلية محترفة مع أحدث أنظمة المراقبة والإنذار. احجز الآن عبر تطبيقنا الذكي واستمتع بالأمان والطمأنينة.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/app"
                  className="bg-[#f0ed59] hover:bg-[#e0dd49] text-[#081e38] px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all hover:shadow-2xl group"
                >
                  <span>ابدأ الآن مجاناً</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <a 
                  href="#features"
                  className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 border border-white/20 transition-all"
                >
                  <span>اعرف المزيد</span>
                </a>
              </div>
              <div className="mt-8 flex items-center gap-6 text-white/70">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-[#f0ed59]" />
                  <span>بدون رسوم تسجيل</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-[#f0ed59]" />
                  <span>دعم فني 24/7</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
                <img 
                  src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=800&h=600&fit=crop" 
                  alt="Security Guard" 
                  className="rounded-xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 bg-white rounded-xl p-4 shadow-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <Shield className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">98%</p>
                      <p className="text-sm text-gray-600">معدل الرضا</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-4xl font-bold text-[#081e38] mb-2">{stat.value}</p>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              خدماتنا المميزة
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              نقدم مجموعة متكاملة من خدمات الحراسة والأمن لحماية محلك التجاري
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl border border-gray-200 hover:border-[#f0ed59] hover:shadow-xl transition-all group"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#081e38] to-[#0a2545] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              آراء عملائنا
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              ثقة عملائنا هي أكبر دليل على جودة خدماتنا
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl border border-gray-200 hover:shadow-lg transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name} 
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">{testimonial.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section className="py-20 bg-gradient-to-br from-[#081e38] to-[#0a2545] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="download-grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#download-grid)" />
          </svg>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                حمّل التطبيق الآن وابدأ الحماية
              </h2>
              <p className="text-xl text-white/80 mb-8">
                متوفر الآن على جميع الأجهزة. احجز خدمة الحراسة في دقائق معدودة!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <a 
                  href="#"
                  className="bg-white text-gray-900 px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-gray-100 transition-all"
                >
                  <Download className="w-5 h-5" />
                  <div className="text-right">
                    <p className="text-xs text-gray-600">متوفر على</p>
                    <p className="text-sm">Google Play</p>
                  </div>
                </a>
                <a 
                  href="#"
                  className="bg-white text-gray-900 px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-gray-100 transition-all"
                >
                  <Download className="w-5 h-5" />
                  <div className="text-right">
                    <p className="text-xs text-gray-600">متوفر على</p>
                    <p className="text-sm">App Store</p>
                  </div>
                </a>
              </div>
              <div className="flex items-center gap-4">
                <a 
                  href="https://hoskadev.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-white text-sm flex items-center gap-2 transition-colors"
                >
                  <span>تطوير بواسطة Hoska Dev</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
                <img 
                  src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=800&fit=crop" 
                  alt="Mobile App" 
                  className="rounded-xl shadow-2xl mx-auto"
                  style={{ maxHeight: '500px', objectFit: 'cover' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-br from-gray-50 to-white p-12 rounded-3xl border-2 border-[#f0ed59] shadow-xl">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              جاهز لحماية محلك التجاري؟
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              انضم إلى مئات التجار الذين يثقون بنا لحماية أعمالهم
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/app"
                className="bg-gradient-to-r from-[#081e38] to-[#0a2545] text-white px-8 py-4 rounded-xl font-bold hover:shadow-2xl transition-all"
              >
                ابدأ الآن
              </Link>
              <Link 
                to="/contact"
                className="bg-white text-[#081e38] px-8 py-4 rounded-xl font-bold border-2 border-[#081e38] hover:bg-gray-50 transition-all"
              >
                تواصل معنا
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#081e38] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-[#f0ed59] rounded-lg flex items-center justify-center">
                  <span className="text-2xl">🛡️</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg">SARL ABAR SOUF</h3>
                  <p className="text-sm text-white/70">حراسة ليلية للمحلات</p>
                </div>
              </div>
              <p className="text-white/70 text-sm">
                خدمات حراسة احترافية لحماية محلك التجاري على مدار الساعة
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#features" className="text-white/70 hover:text-white transition-colors">الخدمات</a></li>
                <li><a href="#testimonials" className="text-white/70 hover:text-white transition-colors">آراء العملاء</a></li>
                <li><Link to="/blog" className="text-white/70 hover:text-white transition-colors">المدونة</Link></li>
                <li><Link to="/contact" className="text-white/70 hover:text-white transition-colors">تواصل معنا</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">التطبيق</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/app" className="text-white/70 hover:text-white transition-colors">دخول التطبيق</Link></li>
                <li><a href="#" className="text-white/70 hover:text-white transition-colors">Google Play</a></li>
                <li><a href="#" className="text-white/70 hover:text-white transition-colors">App Store</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">تواصل معنا</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2 text-white/70">
                  <Phone className="w-4 h-4" />
                  <a href="tel:+966501234567" className="hover:text-white transition-colors">+966 50 123 4567</a>
                </li>
                <li className="flex items-center gap-2 text-white/70">
                  <Mail className="w-4 h-4" />
                  <a href="mailto:info@sarlabarsouf.shop" className="hover:text-white transition-colors">info@sarlabarsouf.shop</a>
                </li>
                <li className="flex items-start gap-2 text-white/70">
                  <MapPin className="w-4 h-4 mt-1" />
                  <span>الرياض، المملكة العربية السعودية</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/70 text-sm">
              © 2024 SARL ABAR SOUF. جميع الحقوق محفوظة.
            </p>
            <div className="flex items-center gap-2 text-sm">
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
