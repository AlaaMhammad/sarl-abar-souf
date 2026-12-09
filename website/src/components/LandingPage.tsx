import { Shield, ShieldCheck, Camera, Navigation, Bell, Star, Phone, Mail, MapPin, Download, ChevronDown, Check, Code, Globe, Smartphone, ArrowLeft, ExternalLink } from 'lucide-react';
import { Link } from 'react-router';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';
import { motion } from 'motion/react';

export function LandingPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccess(true);
    setFormData({ name: '', email: '', phone: '', message: '' });
    setTimeout(() => setShowSuccess(false), 5000);
  };

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white/95 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#f0ed59] to-[#e0dd49] rounded-xl flex items-center justify-center">
                <span className="text-2xl">🛡️</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#081e38]">SARL ABAR SOUF</h1>
                <p className="text-xs text-gray-600">حراسة ليلية احترافية</p>
              </div>
            </div>
            
            <nav className="hidden md:flex items-center gap-6">
              <a href="#features" className="text-gray-700 hover:text-[#081e38] transition-colors">الخدمات</a>
              <a href="#testimonials" className="text-gray-700 hover:text-[#081e38] transition-colors">آراء العملاء</a>
              <a href="/blog" className="text-gray-700 hover:text-[#081e38] transition-colors">المدونة</a>
              <a href="#contact" className="text-gray-700 hover:text-[#081e38] transition-colors">تواصل معنا</a>
              <Link 
                to="/app" 
                className="bg-gradient-to-r from-[#081e38] to-[#0a2545] text-white px-6 py-2.5 rounded-xl hover:shadow-lg transition-all flex items-center gap-2"
              >
                <span>دخول التطبيق</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </nav>

            <Link 
              to="/app" 
              className="md:hidden bg-gradient-to-r from-[#081e38] to-[#0a2545] text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2"
            >
              <span>دخول</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block bg-[#f0ed59]/20 px-4 py-2 rounded-full mb-6">
                <span className="text-[#081e38] font-medium text-sm">🛡️ حماية احترافية على مدار الساعة</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold text-[#081e38] mb-6 leading-tight">
                حراسة ليلية <span className="text-[#f0ed59]">موثوقة</span> لمحلك التجاري
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                احمِ استثمارك مع خدمات حراسة احترافية. فريق مدرب، تقنيات حديثة، وراحة بال تامة.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link 
                  to="/app" 
                  className="bg-gradient-to-r from-[#081e38] to-[#0a2545] text-white px-8 py-4 rounded-xl hover:shadow-xl transition-all flex items-center justify-center gap-2 text-lg font-medium"
                >
                  <span>ابدأ الآن</span>
                  <ArrowLeft className="w-5 h-5" />
                </Link>
                
                <a 
                  href="#features" 
                  className="border-2 border-[#081e38] text-[#081e38] px-8 py-4 rounded-xl hover:bg-[#081e38] hover:text-white transition-all flex items-center justify-center gap-2 text-lg font-medium"
                >
                  <span>استكشف الخدمات</span>
                  <ChevronDown className="w-5 h-5" />
                </a>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
                <div>
                  <div className="text-3xl font-bold text-[#081e38]">500+</div>
                  <div className="text-sm text-gray-600">عميل راضٍ</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#081e38]">24/7</div>
                  <div className="text-sm text-gray-600">دعم مستمر</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#081e38]">5★</div>
                  <div className="text-sm text-gray-600">تقييم العملاء</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1750218191570-a7136fd88553?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWN1cml0eSUyMGd1YXJkJTIwbmlnaHQlMjBzaGlmdCUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzAzMTcxNTF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="حارس أمن محترف"
                  className="w-full h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081e38]/60 to-transparent"></div>
                
                <div className="absolute bottom-8 right-8 left-8 bg-white/95 backdrop-blur-sm rounded-xl p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#f0ed59] rounded-full flex items-center justify-center">
                      <Shield className="w-6 h-6 text-[#081e38]" />
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-[#081e38]">حراسة احترافية</div>
                      <div className="text-sm text-gray-600">فريق مدرب ومرخص</div>
                    </div>
                    <div className="text-green-500 font-bold">نشط الآن</div>
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-4 -right-4 bg-white rounded-xl shadow-xl p-4"
              >
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <Check className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <div className="font-bold text-sm">مرخص رسمياً</div>
                    <div className="text-xs text-gray-500">معتمد ومؤمن</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
                className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-xl p-4"
              >
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  </div>
                  <div>
                    <div className="font-bold text-sm">تقييم 5 نجوم</div>
                    <div className="text-xs text-gray-500">من +500 عميل</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-[#f0ed59]/20 px-4 py-2 rounded-full mb-4">
              <span className="text-[#081e38] font-medium">خدماتنا</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#081e38] mb-4">
              حلول أمنية متكاملة لكل احتياج
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              نقدم مجموعة شاملة من خدمات الحراسة المصممة خصيصاً لحماية محلك التجاري
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Shield className="w-8 h-8" />,
                title: 'حراسة ليلية عادية',
                desc: 'حارس مدرب ومجهز يعمل طوال فترة الليل لحماية محلك التجاري',
                price: 'من 345 ر.س',
                features: ['حارس مدرب', '8-12 ساعة', 'تقارير يومية']
              },
              {
                icon: <ShieldCheck className="w-8 h-8" />,
                title: 'حراسة مشددة',
                desc: 'فريق متكامل من الحراس المدربين على أعلى مستوى لحماية قصوى',
                price: 'من 575 ر.س',
                features: ['فريق 2-3 حراس', 'تغطية كاملة', 'استجابة سريعة'],
                featured: true
              },
              {
                icon: <Camera className="w-8 h-8" />,
                title: 'حراسة مع كاميرات',
                desc: 'حراسة مباشرة مع نظام مراقبة وتسجيل بالفيديو عالي الجودة',
                price: 'من 460 ر.س',
                features: ['مراقبة HD', 'تسجيل كامل', 'تقارير مرئية']
              },
              {
                icon: <Navigation className="w-8 h-8" />,
                title: 'دوريات أمنية',
                desc: 'جولات منتظمة كل ساعة لضمان سلامة المحيط الخارجي',
                price: 'من 518 ر.س',
                features: ['جولات منتظمة', 'تفتيش شامل', 'GPS Tracking']
              },
              {
                icon: <Bell className="w-8 h-8" />,
                title: 'حراسة مع إنذار',
                desc: 'نظام إنذار متطور مع استجابة فورية لأي محاولة اختراق',
                price: 'من 403 ر.س',
                features: ['إنذار ذكي', 'إشعارات فورية', 'ربط مع الشرطة']
              },
              {
                icon: <Smartphone className="w-8 h-8" />,
                title: 'تطبيق ذكي',
                desc: 'تحكم كامل في خدمات الحراسة من هاتفك المحمول',
                price: 'مجاني',
                features: ['حجز فوري', 'تتبع حي', 'تقارير لحظية']
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`bg-white rounded-2xl p-8 hover:shadow-2xl transition-all border-2 ${
                  service.featured ? 'border-[#f0ed59] relative' : 'border-gray-100'
                }`}
              >
                {service.featured && (
                  <div className="absolute -top-3 right-6 bg-[#f0ed59] text-[#081e38] px-4 py-1 rounded-full text-sm font-bold">
                    الأكثر طلباً
                  </div>
                )}
                
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${
                  service.featured 
                    ? 'bg-gradient-to-br from-[#f0ed59] to-[#e0dd49]' 
                    : 'bg-[#081e38]/10'
                }`}>
                  <div className={service.featured ? 'text-[#081e38]' : 'text-[#081e38]'}>
                    {service.icon}
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-[#081e38] mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{service.desc}</p>
                
                <div className="text-3xl font-bold text-[#081e38] mb-6">{service.price}</div>
                
                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-600">
                      <Check className="w-5 h-5 text-green-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Link
                  to="/app"
                  className={`w-full py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${
                    service.featured
                      ? 'bg-gradient-to-r from-[#081e38] to-[#0a2545] text-white hover:shadow-lg'
                      : 'bg-gray-100 text-[#081e38] hover:bg-gray-200'
                  }`}
                >
                  <span>احجز الآن</span>
                  <ArrowLeft className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-[#f0ed59]/20 px-4 py-2 rounded-full mb-4">
              <span className="text-[#081e38] font-medium">آراء العملاء</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#081e38] mb-4">
              ماذا يقول عملاؤنا
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              ثقة أكثر من 500 عميل في خدماتنا الاحترافية
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'أحمد المالكي',
                role: 'صاحب محل مجوهرات',
                image: 'https://i.pravatar.cc/150?img=12',
                rating: 5,
                text: 'خدمة ممتازة وحراس محترفون. أشعر براحة بال تامة مع SARL ABAR SOUF. التطبيق سهل الاستخدام والتقارير دقيقة.'
              },
              {
                name: 'فاطمة السعيد',
                role: 'مديرة محل تجاري',
                image: 'https://i.pravatar.cc/150?img=5',
                rating: 5,
                text: 'أفضل شركة حراسة تعاملت معها. الفريق منضبط والأسعار معقولة. التكنولوجيا المستخدمة حديثة جداً.'
              },
              {
                name: 'محمد العتيبي',
                role: 'صاحب مطعم',
                image: 'https://i.pravatar.cc/150?img=33',
                rating: 5,
                text: 'منذ أن بدأت مع SARL ABAR SOUF وأنا مرتاح. الحراس ملتزمون والخدمة متوفرة 24/7. أنصح بها بشدة!'
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all"
              >
                <div className="flex items-center gap-4 mb-6">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h4 className="font-bold text-[#081e38]">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
                
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                
                <p className="text-gray-700 leading-relaxed">{testimonial.text}</p>
              </motion.div>
            ))}
          </div>

          {/* Trust Badges */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: <Shield className="w-8 h-8" />, title: 'مرخص رسمياً', desc: 'من وزارة الداخلية' },
              { icon: <Check className="w-8 h-8" />, title: 'مؤمن بالكامل', desc: 'تأمين شامل للخدمات' },
              { icon: <Star className="w-8 h-8" />, title: 'حراس مدربون', desc: 'شهادات معتمدة' },
              { icon: <Globe className="w-8 h-8" />, title: 'تغطية واسعة', desc: 'جميع مدن المملكة' }
            ].map((badge, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-[#f0ed59]/20 rounded-2xl flex items-center justify-center mx-auto mb-3 text-[#081e38]">
                  {badge.icon}
                </div>
                <h5 className="font-bold text-[#081e38] mb-1">{badge.title}</h5>
                <p className="text-sm text-gray-600">{badge.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-[#081e38] via-[#0a2545] to-[#0c2d52]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                حمّل التطبيق الآن
              </h2>
              <p className="text-xl text-white/80 mb-8 leading-relaxed">
                احجز خدمات الحراسة بسهولة من هاتفك المحمول. متابعة فورية، تقارير دقيقة، وتحكم كامل.
              </p>
              
              <div className="space-y-4 mb-8">
                {[
                  'حجز فوري للخدمات',
                  'تتبع الحراس مباشرة',
                  'تقارير وإشعارات فورية',
                  'دفع آمن ومتعدد الطرق'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 text-white">
                    <div className="w-6 h-6 bg-[#f0ed59] rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-[#081e38]" />
                    </div>
                    <span className="text-lg">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/app"
                  className="bg-[#f0ed59] hover:bg-[#e0dd49] text-[#081e38] px-8 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-3 shadow-lg"
                >
                  <Download className="w-5 h-5" />
                  <span>فتح التطبيق</span>
                </Link>
                
                <a
                  href="https://hoskadev.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-3 border border-white/20"
                >
                  <Code className="w-5 h-5" />
                  <span>من تطوير Hoska Dev</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <div className="mt-8 pt-8 border-t border-white/20">
                <p className="text-white/60 text-sm mb-3">تطبيق مطور بواسطة:</p>
                <a 
                  href="https://hoskadev.com" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-white/10 hover:bg-white/20 px-6 py-3 rounded-xl transition-all group"
                >
                  <div className="w-10 h-10 bg-[#f0ed59] rounded-lg flex items-center justify-center">
                    <Code className="w-5 h-5 text-[#081e38]" />
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-white">Hoska Dev</div>
                    <div className="text-xs text-white/70">شركة تطوير البرمجيات</div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-white/70 group-hover:text-white transition-colors" />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1761479353103-2d4072ea5037?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBidWlsZGluZyUyMG5pZ2h0JTIwc2VjdXJpdHl8ZW58MXx8fHwxNzcwMzE3MTUxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="تطبيق الحراسة"
                  className="w-full max-w-md mx-auto rounded-2xl shadow-2xl"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-[#f0ed59]/20 px-4 py-2 rounded-full mb-4">
              <span className="text-[#081e38] font-medium">تواصل معنا</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#081e38] mb-4">
              هل لديك استفسار؟
            </h2>
            <p className="text-xl text-gray-600">
              فريقنا جاهز للرد على جميع أسئلتك
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#f0ed59]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-[#081e38]" />
                </div>
                <div>
                  <h4 className="font-bold text-[#081e38] mb-1">الهاتف</h4>
                  <a href="tel:+966501234567" className="text-gray-600 hover:text-[#081e38]">
                    +966 50 123 4567
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#f0ed59]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-[#081e38]" />
                </div>
                <div>
                  <h4 className="font-bold text-[#081e38] mb-1">البريد الإلكتروني</h4>
                  <a href="mailto:info@sarlabarsouf.shop" className="text-gray-600 hover:text-[#081e38]">
                    info@sarlabarsouf.shop
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#f0ed59]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-[#081e38]" />
                </div>
                <div>
                  <h4 className="font-bold text-[#081e38] mb-1">العنوان</h4>
                  <p className="text-gray-600">
                    الرياض، المملكة العربية السعودية
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-gray-200">
                <h4 className="font-bold text-[#081e38] mb-4">تابعنا على وسائل التواصل</h4>
                <div className="flex gap-3">
                  {['twitter', 'facebook', 'instagram', 'linkedin'].map((social) => (
                    <a
                      key={social}
                      href={`https://${social}.com`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-[#081e38]/10 hover:bg-[#081e38] text-[#081e38] hover:text-white rounded-xl flex items-center justify-center transition-all"
                    >
                      <Globe className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-lg">
              {showSuccess && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 flex items-center gap-2">
                  <Check className="w-5 h-5" />
                  <span>تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.</span>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="block text-[#081e38] font-medium mb-2">الاسم</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#081e38] focus:ring-2 focus:ring-[#081e38]/20 outline-none transition-all"
                    placeholder="أدخل اسمك"
                  />
                </div>

                <div>
                  <label className="block text-[#081e38] font-medium mb-2">البريد الإلكتروني</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#081e38] focus:ring-2 focus:ring-[#081e38]/20 outline-none transition-all"
                    placeholder="example@email.com"
                  />
                </div>

                <div>
                  <label className="block text-[#081e38] font-medium mb-2">رقم الهاتف</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#081e38] focus:ring-2 focus:ring-[#081e38]/20 outline-none transition-all"
                    placeholder="+966 XX XXX XXXX"
                  />
                </div>

                <div>
                  <label className="block text-[#081e38] font-medium mb-2">الرسالة</label>
                  <textarea
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#081e38] focus:ring-2 focus:ring-[#081e38]/20 outline-none transition-all resize-none"
                    placeholder="اكتب رسالتك هنا..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#081e38] to-[#0a2545] text-white py-4 rounded-xl font-bold hover:shadow-xl transition-all"
                >
                  إرسال الرسالة
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#081e38] text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-[#f0ed59] rounded-lg flex items-center justify-center">
                  <span className="text-xl">🛡️</span>
                </div>
                <div>
                  <h3 className="font-bold">SARL ABAR SOUF</h3>
                  <p className="text-xs text-white/60">حراسة ليلية احترافية</p>
                </div>
              </div>
              <p className="text-white/70 text-sm">
                نوفر خدمات حراسة ليلية احترافية للمحلات التجارية في جميع أنحاء المملكة.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-white/70">
                <li><a href="#features" className="hover:text-white transition-colors">الخدمات</a></li>
                <li><a href="#testimonials" className="hover:text-white transition-colors">آراء العملاء</a></li>
                <li><Link to="/blog" className="hover:text-white transition-colors">المدونة</Link></li>
                <li><a href="#contact" className="hover:text-white transition-colors">تواصل معنا</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">الخدمات</h4>
              <ul className="space-y-2 text-white/70">
                <li><Link to="/app" className="hover:text-white transition-colors">حراسة ليلية</Link></li>
                <li><Link to="/app" className="hover:text-white transition-colors">حراسة مشددة</Link></li>
                <li><Link to="/app" className="hover:text-white transition-colors">حراسة مع كاميرات</Link></li>
                <li><Link to="/app" className="hover:text-white transition-colors">دوريات أمنية</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">مطور التطبيق</h4>
              <a 
                href="https://hoskadev.com" 
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-white/10 hover:bg-white/20 rounded-xl p-4 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#f0ed59] rounded-lg flex items-center justify-center">
                    <Code className="w-5 h-5 text-[#081e38]" />
                  </div>
                  <div className="flex-1">
                    <div className="font-bold">Hoska Dev</div>
                    <div className="text-xs text-white/70">تطوير تطبيقات</div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-white/70 group-hover:text-white" />
                </div>
              </a>
              <p className="text-white/70 text-sm mt-4">
                شركة متخصصة في تطوير التطبيقات الويب والموبايل
              </p>
            </div>
          </div>

          <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm">
              © 2024 SARL ABAR SOUF. جميع الحقوق محفوظة.
            </p>
            <div className="flex items-center gap-4 text-sm text-white/60">
              <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-1">
                <span>Developed by Hoska Dev</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
