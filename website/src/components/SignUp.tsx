import { useState } from 'react';
import { User } from '../App';
import { ChevronRight, User as UserIcon, Mail, Lock, Eye, EyeOff, Shield } from 'lucide-react';

interface SignUpProps {
  onSignUp: (user: User) => void;
  onBack: () => void;
  onPrivacy?: () => void;
  onTerms?: () => void;
}

export function SignUp({ onSignUp, onBack, onPrivacy, onTerms }: SignUpProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!agreedToTerms) {
      alert('يجب الموافقة على شروط الاستخدام وسياسة الخصوصية للمتابعة');
      return;
    }
    
    if (formData.password !== formData.confirmPassword) {
      alert('كلمة المرور غير متطابقة');
      return;
    }

    if (formData.password.length < 6) {
      alert('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }

    const newUser: User = {
      name: formData.name,
      email: formData.email,
      photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
    };
    
    setTimeout(() => {
      onSignUp(newUser);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#081e38] via-[#0a2545] to-[#081e38] flex items-center justify-center p-4" dir="rtl">
      <div className="max-w-md w-full my-8">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="mb-6 text-white/70 hover:text-white flex items-center gap-2 transition-colors bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2"
        >
          <ChevronRight className="w-5 h-5" />
          رجوع
        </button>

        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#f0ed59] to-[#e0dd49] rounded-3xl blur-xl opacity-50"></div>
              <div className="relative w-24 h-24 bg-gradient-to-br from-[#f0ed59] to-[#e0dd49] rounded-3xl flex items-center justify-center shadow-2xl">
                <span className="text-5xl">🛡️</span>
              </div>
            </div>
          </div>
          <h1 className="text-white text-2xl font-bold mb-2">إنشاء حساب جديد</h1>
          <p className="text-white/70 text-sm">انضم إلى SARL ABAR SOUF</p>
        </div>

        {/* Sign Up Card */}
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-xl p-8 border border-white/20">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name Field */}
            <div>
              <label className="block text-sm text-[#f0ed59] mb-2 flex items-center gap-2">
                <UserIcon className="w-4 h-4" />
                الاسم الكامل
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="أدخل اسمك الكامل"
                required
                className="w-full bg-white/10 rounded-xl py-4 px-4 border-2 border-white/20 focus:border-[#f0ed59] focus:outline-none transition-all text-white placeholder-white/50"
              />
            </div>

            {/* Email Field */}
            <div>
              <label className="block text-sm text-[#f0ed59] mb-2 flex items-center gap-2">
                <Mail className="w-4 h-4" />
                البريد الإلكتروني
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                placeholder="example@email.com"
                required
                className="w-full bg-white/10 rounded-xl py-4 px-4 border-2 border-white/20 focus:border-[#f0ed59] focus:outline-none transition-all text-white placeholder-white/50"
              />
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm text-[#f0ed59] mb-2 flex items-center gap-2">
                <Lock className="w-4 h-4" />
                كلمة المرور
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  placeholder="6 أحرف على الأقل"
                  required
                  minLength={6}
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

            {/* Confirm Password Field */}
            <div>
              <label className="block text-sm text-[#f0ed59] mb-2 flex items-center gap-2">
                <Lock className="w-4 h-4" />
                تأكيد كلمة المرور
              </label>
              <input
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                placeholder="أعد إدخال كلمة المرور"
                required
                className="w-full bg-white/10 rounded-xl py-4 px-4 border-2 border-white/20 focus:border-[#f0ed59] focus:outline-none transition-all text-white placeholder-white/50"
              />
            </div>

            {/* Terms Checkbox */}
            <div className="bg-white/5 rounded-xl p-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="w-5 h-5 text-[#f0ed59] border-white/30 rounded focus:ring-[#f0ed59] bg-white/10 mt-0.5"
                />
                <span className="text-sm text-white/90 flex-1">
                  أوافق على{' '}
                  <button 
                    type="button"
                    onClick={onTerms}
                    className="text-[#f0ed59] hover:text-[#e0dd49] underline"
                  >
                    شروط الاستخدام
                  </button>
                  {' '}و{' '}
                  <button 
                    type="button"
                    onClick={onPrivacy}
                    className="text-[#f0ed59] hover:text-[#e0dd49] underline"
                  >
                    سياسة الخصوصية
                  </button>
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#f0ed59] to-[#e0dd49] hover:from-[#e0dd49] hover:to-[#d0cd39] text-[#081e38] rounded-xl py-4 transition-all shadow-lg hover:shadow-xl font-medium flex items-center justify-center gap-2"
            >
              <Shield className="w-5 h-5" />
              إنشاء حساب
            </button>
          </form>
        </div>

        {/* Already have account */}
        <div className="text-center mt-6">
          <p className="text-white/70 text-sm">
            لديك حساب بالفعل؟{' '}
            <button 
              onClick={onBack}
              className="text-[#f0ed59] hover:text-[#e0dd49] font-medium transition-colors"
            >
              تسجيل الدخول
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
