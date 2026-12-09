import { Link, useParams } from 'react-router';
import { Calendar, Clock, ArrowRight, ExternalLink, Share2 } from 'lucide-react';
import { blogPosts } from '../../data/blogPosts';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

export function BlogPost() {
  const { slug } = useParams();
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">المقال غير موجود</h1>
          <Link to="/blog" className="text-[#081e38] hover:text-[#0a2545] transition-colors">
            العودة إلى المدونة
          </Link>
        </div>
      </div>
    );
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt,
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    }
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
            <div className="flex items-center gap-6">
              <Link to="/" className="text-gray-700 hover:text-[#081e38] transition-colors">الرئيسية</Link>
              <Link to="/blog" className="text-gray-700 hover:text-[#081e38] transition-colors">المدونة</Link>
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

      {/* Hero Image */}
      <div className="pt-20">
        <div className="relative h-96 overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
          
          {/* Breadcrumb */}
          <div className="absolute top-8 right-0 left-0">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-2 text-white/80 text-sm">
                <Link to="/" className="hover:text-white transition-colors">الرئيسية</Link>
                <span>/</span>
                <Link to="/blog" className="hover:text-white transition-colors">المدونة</Link>
                <span>/</span>
                <span className="text-white">المقال الحالي</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Article Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map((tag, index) => (
              <span
                key={index}
                className="bg-[#f0ed59]/20 text-[#081e38] px-4 py-2 rounded-lg text-sm font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            {post.title}
          </h1>
          
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-6 text-gray-600">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>{new Date(post.date).toLocaleDateString('ar-SA')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>{post.readTime}</span>
              </div>
              <div className="font-medium text-[#081e38]">
                {post.author}
              </div>
            </div>
            
            <button
              onClick={handleShare}
              className="flex items-center gap-2 text-gray-600 hover:text-[#081e38] transition-colors"
            >
              <Share2 className="w-5 h-5" />
              <span>مشاركة</span>
            </button>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <article className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg prose-slate max-w-none
            prose-headings:text-gray-900 prose-headings:font-bold
            prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl
            prose-p:text-gray-700 prose-p:leading-relaxed prose-p:text-lg
            prose-a:text-[#081e38] prose-a:font-bold prose-a:no-underline hover:prose-a:text-[#0a2545]
            prose-strong:text-gray-900 prose-strong:font-bold
            prose-code:text-[#081e38] prose-code:bg-gray-100 prose-code:px-2 prose-code:py-1 prose-code:rounded
            prose-pre:bg-[#1e1e1e] prose-pre:text-white
            prose-ul:list-disc prose-ul:mr-6
            prose-ol:list-decimal prose-ol:mr-6
            prose-li:text-gray-700 prose-li:leading-relaxed
            prose-blockquote:border-r-4 prose-blockquote:border-[#f0ed59] prose-blockquote:bg-gray-50 prose-blockquote:pr-4
          ">
            <ReactMarkdown
              components={{
                code({ node, inline, className, children, ...props }) {
                  const match = /language-(\w+)/.exec(className || '');
                  return !inline && match ? (
                    <SyntaxHighlighter
                      style={vscDarkPlus}
                      language={match[1]}
                      PreTag="div"
                      {...props}
                    >
                      {String(children).replace(/\n$/, '')}
                    </SyntaxHighlighter>
                  ) : (
                    <code className={className} {...props}>
                      {children}
                    </code>
                  );
                },
              }}
            >
              {post.content}
            </ReactMarkdown>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      <section className="py-16 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">مقالات ذات صلة</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts
              .filter(p => p.id !== post.id)
              .slice(0, 3)
              .map((relatedPost) => (
                <Link
                  key={relatedPost.id}
                  to={`/blog/${relatedPost.slug}`}
                  className="bg-gray-50 rounded-xl overflow-hidden hover:shadow-lg transition-all group"
                >
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={relatedPost.image}
                      alt={relatedPost.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#081e38] transition-colors">
                      {relatedPost.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                      {relatedPost.excerpt}
                    </p>
                    <div className="text-[#081e38] font-bold text-sm flex items-center gap-2">
                      <span>اقرأ المزيد</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-[#081e38] to-[#0a2545]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            هل أعجبك المقال؟
          </h2>
          <p className="text-xl text-white/80 mb-8">
            تابع المزيد من المقالات التقنية على موقع Hoska Dev
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://hoskadev.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#f0ed59] hover:bg-[#e0dd49] text-[#081e38] px-8 py-4 rounded-xl font-bold transition-all inline-flex items-center justify-center gap-2"
            >
              <span>زيارة Hoska Dev</span>
              <ExternalLink className="w-5 h-5" />
            </a>
            <Link
              to="/blog"
              className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-bold border-2 border-white/20 transition-all"
            >
              جميع المقالات
            </Link>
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
