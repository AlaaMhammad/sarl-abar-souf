import { useState } from 'react';
import { User } from '../App';
import { Mail, Lock, Eye, EyeOff, AlertCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router';

interface LoginScreenProps {
  onLogin: (user: User) => void;
  onForgotPassword: () => void;
  onSignUp: () => void;
  onPrivacy?: () => void;
  onTerms?: () => void;
}

export function LoginScreen({ onLogin, onForgotPassword, onSignUp, onPrivacy, onTerms }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  // بيانات الحساب التجريبي
  const DEMO_EMAIL = 'demo@sarlabarsouf.shop';
  const DEMO_PASSWORD = '123456';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('يرجى إدخال البريد الإلكتروني وكلمة المرور');
      return;
    }

    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      const user: User = {
        name: 'مستخدم تجريبي',
        email: DEMO_EMAIL,
        photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
      };
      onLogin(user);
    } else {
      setError('البريد الإلكتروني أو كلمة المرور غير صحيحة');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#081e38] via-[#0a2545] to-[#081e38] flex items-center justify-center p-4" dir="rtl">
      {/* زر الرجوع للموقع */}
      <Link 
        to="/"
        className="fixed top-6 right-6 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-all border border-white/20 z-50"
      >
        <ArrowRight className="w-4 h-4" />
        <span>العودة للموقع</span>
      </Link>

      <div className="max-w-md w-full my-8">
        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#f0ed59] to-[#e0dd49] rounded-3xl blur-xl opacity-50"></div>
              <div className="relative w-28 h-28 bg-gradient-to-br from-[#f0ed59] to-[#e0dd49] rounded-3xl flex items-center justify-center shadow-2xl">
                <span className="text-6xl">🛡️</span>
              </div>
            </div>
          </div>
          <h1 className="text-white text-3xl font-bold mb-3">مرحباً بك</h1>
          <p className="text-white/80 text-base">في SARL ABAR SOUF</p>
          <p className="text-[#f0ed59] text-sm mt-1">خدمات حراسة ليلية احترافية للمحلات</p>
        </div>

        {/* Login Card */}
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-xl p-8 border border-white/20">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-gradient-to-r from-red-500/20 to-red-600/20 border-2 border-red-400 rounded-2xl p-4 animate-fade-in">
                <div className="flex items-center gap-2 text-red-200">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <p className="text-sm">{error}</p>
                </div>
              </div>
            )}

            {/* Email Field */}
            <div>
              <label className="block text-sm text-[#f0ed59] mb-2 flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#f0ed59]" />
                البريد الإلكتروني
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="demo@sarlabarsouf.shop"
                className="w-full bg-white/10 rounded-xl py-4 px-4 border-2 border-white/20 focus:border-[#f0ed59] focus:outline-none transition-all text-white placeholder-white/50"
              />
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm text-[#f0ed59] mb-2 flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#f0ed59]" />
                كلمة المرور
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••"
                  className="w-full bg-white/10 rounded-xl py-4 px-4 border-2 border-white/20 focus:border-[#f0ed59] focus:outline-none transition-all text-white placeholder-white/50"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-[#f0ed59] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 text-[#f0ed59] border-white/30 rounded focus:ring-[#f0ed59] bg-white/10" 
                />
                <span className="text-white">تذكرني</span>
              </label>
              <button
                type="button"
                onClick={onForgotPassword}
                className="text-[#f0ed59] hover:text-[#e0dd49] font-medium transition-colors" 
              >
                نسيت كلمة المرور؟
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#f0ed59] to-[#e0dd49] hover:from-[#e0dd49] hover:to-[#d0cd39] text-[#081e38] rounded-xl py-4 transition-all shadow-lg hover:shadow-xl font-medium"
            >
              تسجيل الدخول
            </button>
          </form>
        </div>

        {/* Or Divider */}
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1">
            <div className="w-full border-t-2 border-white/20"></div>
          </div>
          <div>
            <span className="px-4 bg-gradient-to-b from-[#081e38] via-[#0a2545] to-[#081e38] text-white/70 text-sm font-medium">أو</span>
          </div>
          <div className="flex-1">
            <div className="w-full border-t-2 border-white/20"></div>
          </div>
        </div>

        {/* Sign Up Link */}
        <div className="text-center">
          <p className="text-white/70 text-sm mb-6">
            ليس لديك حساب؟{' '}
            <button 
              onClick={onSignUp}
              className="text-[#f0ed59] hover:text-[#e0dd49] font-medium transition-colors" 
            >
              إنشاء حساب جديد
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}