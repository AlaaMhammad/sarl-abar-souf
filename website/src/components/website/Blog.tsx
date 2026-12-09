import { Link } from 'react-router';
import { ArrowRight, Calendar, Clock, ExternalLink } from 'lucide-react';
import { blogPosts } from '../../data/blogPosts';

export function Blog() {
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
            <div className="flex items-center gap-6">
              <Link to="/" className="text-gray-700 hover:text-[#081e38] transition-colors">الرئيسية</Link>
              <Link to="/contact" className="text-gray-700 hover:text-[#081e38] transition-colors">تواصل معنا</Link>
              <Link 
                to="/app" 
                className="bg-gradient-to-r from-[#081e38] to-[#0a2545] text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all"
              >
                دخول التطبيق
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-[#081e38] via-[#0a2545] to-[#0c2d52]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              مدونة التقنية
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              مقالات متخصصة في البرمجة وتطوير التطبيقات من فريق Hoska Dev
            </p>
            <div className="mt-8">
              <a 
                href="https://hoskadev.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#f0ed59] hover:text-[#e0dd49] transition-colors"
              >
                <span>تطوير بواسطة Hoska Dev</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(post.date).toLocaleDateString('ar-SA')}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  
                  <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#081e38] transition-colors line-clamp-2">
                    {post.title}
                  </h2>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {post.tags.slice(0, 2).map((tag, index) => (
                        <span
                          key={index}
                          className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="text-[#081e38] font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
                      <span>اقرأ المزيد</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-600">
                      بواسطة <span className="font-bold text-[#081e38]">{post.author}</span>
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About Hoska Dev */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-br from-gray-50 to-white p-12 rounded-3xl border-2 border-[#f0ed59]">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              عن Hoska Dev
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              شركة متخصصة في تطوير التطبيقات والمواقع الإلكترونية باستخدام أحدث التقنيات
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://hoskadev.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-[#081e38] to-[#0a2545] text-white px-8 py-4 rounded-xl font-bold hover:shadow-2xl transition-all inline-flex items-center justify-center gap-2"
              >
                <span>زيارة الموقع</span>
                <ExternalLink className="w-5 h-5" />
              </a>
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
