import { useState } from 'react';
import { ChevronRight, Mail, Check } from 'lucide-react';

interface ForgotPasswordProps {
  onBack: () => void;
}

export function ForgotPassword({ onBack }: ForgotPasswordProps) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#081e38] via-[#0a2545] to-[#081e38] flex items-center justify-center p-4" dir="rtl">
        <div className="max-w-md w-full">
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-xl p-8 text-center border border-white/20">
            <div className="w-20 h-20 bg-[#f0ed59] rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-[#081e38]" />
            </div>
            <h2 className="text-white text-2xl font-bold mb-3">تم إرسال رابط الاستعادة!</h2>
            <p className="text-white/70 mb-6">
              تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني. يرجى التحقق من صندوق الوارد.
            </p>
            <button
              onClick={onBack}
              className="w-full bg-gradient-to-r from-[#f0ed59] to-[#e0dd49] hover:from-[#e0dd49] hover:to-[#d0cd39] text-[#081e38] rounded-xl py-4 transition-all shadow-lg font-medium"
            >
              العودة لتسجيل الدخول
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#081e38] via-[#0a2545] to-[#081e38] flex items-center justify-center p-4" dir="rtl">
      <div className="max-w-md w-full my-8">
        <button
          onClick={onBack}
          className="mb-6 text-white/70 hover:text-white flex items-center gap-2 transition-colors bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2"
        >
          <ChevronRight className="w-5 h-5" />
          رجوع
        </button>

        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#f0ed59] to-[#e0dd49] rounded-3xl blur-xl opacity-50"></div>
              <div className="relative w-24 h-24 bg-gradient-to-br from-[#f0ed59] to-[#e0dd49] rounded-3xl flex items-center justify-center shadow-2xl">
                <span className="text-5xl">🛡️</span>
              </div>
            </div>
          </div>
          <h1 className="text-white text-2xl font-bold mb-2">استعادة كلمة المرور</h1>
          <p className="text-white/70 text-sm">أدخل بريدك الإلكتروني لاستعادة حسابك</p>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-3xl shadow-xl p-8 border border-white/20">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm text-[#f0ed59] mb-2 flex items-center gap-2">
                <Mail className="w-4 h-4" />
                البريد الإلكتروني
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@email.com"
                required
                className="w-full bg-white/10 rounded-xl py-4 px-4 border-2 border-white/20 focus:border-[#f0ed59] focus:outline-none transition-all text-white placeholder-white/50"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#f0ed59] to-[#e0dd49] hover:from-[#e0dd49] hover:to-[#d0cd39] text-[#081e38] rounded-xl py-4 transition-all shadow-lg font-medium"
            >
              إرسال رابط الاستعادة
            </button>
          </form>

          <div className="mt-6 p-4 bg-white/5 rounded-xl">
            <p className="text-white/70 text-xs text-center">
              سنرسل لك رابطاً لإعادة تعيين كلمة المرور على بريدك الإلكتروني
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
