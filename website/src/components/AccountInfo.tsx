import { useState } from 'react';
import { User } from '../App';
import { ChevronRight, User as UserIcon, Mail, Camera, Check, Edit2, Save } from 'lucide-react';

interface AccountInfoProps {
  user: User;
  onBack: () => void;
  onUpdateUser: (user: User) => void;
}

export function AccountInfo({ user, onBack, onUpdateUser }: AccountInfoProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email) {
      alert('يرجى ملء جميع الحقول');
      return;
    }

    const updatedUser: User = {
      ...user,
      name: formData.name,
      email: formData.email
    };

    onUpdateUser(updatedUser);
    setIsEditing(false);
    setShowSuccess(true);
    
    setTimeout(() => {
      setShowSuccess(false);
    }, 3000);
  };

  const handleCancel = () => {
    setFormData({
      name: user.name,
      email: user.email
    });
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-gray-100 to-gray-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#081e38] via-[#0a2545] to-[#0c2d52] px-4 py-6 sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-white" />
          </button>
          <div className="flex-1">
            <h1 className="text-white font-bold text-xl">معلومات الحساب</h1>
            <p className="text-white/70 text-sm">عرض وتعديل بياناتك الشخصية</p>
          </div>
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="w-10 h-10 bg-[#f0ed59] rounded-xl flex items-center justify-center hover:bg-[#e0dd49] transition-colors"
            >
              <Edit2 className="w-5 h-5 text-[#081e38]" />
            </button>
          )}
        </div>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <div className="px-4 pt-4">
          <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-4 flex items-center gap-3 animate-fade-in">
            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
              <Check className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-green-900 font-medium">تم التحديث بنجاح!</p>
              <p className="text-green-700 text-sm">تم حفظ التغييرات في حسابك</p>
            </div>
          </div>
        </div>
      )}

      {/* Profile Photo Section */}
      <div className="px-4 pt-6">
        <div className="bg-white rounded-2xl p-6 border-2 border-[#081e38]/10">
          <h3 className="text-gray-900 font-bold mb-4">الصورة الشخصية</h3>
          <div className="flex items-center gap-4">
            <div className="relative">
              <img 
                src={user.photoURL} 
                alt={user.name}
                className="w-20 h-20 rounded-full border-4 border-[#f0ed59]"
              />
              <button className="absolute -bottom-1 -right-1 w-8 h-8 bg-[#081e38] rounded-full flex items-center justify-center border-2 border-white hover:bg-[#0a2545] transition-colors">
                <Camera className="w-4 h-4 text-white" />
              </button>
            </div>
            <div>
              <p className="text-gray-900 font-medium">{user.name}</p>
              <p className="text-gray-500 text-sm mt-1">انقر على الكاميرا لتغيير الصورة</p>
            </div>
          </div>
        </div>
      </div>

      {/* Account Form */}
      <form onSubmit={handleSubmit} className="px-4 pt-4 space-y-4">
        {/* Name Field */}
        <div className="bg-white rounded-2xl p-5 border-2 border-[#081e38]/10">
          <label className="block text-gray-700 font-medium mb-3 flex items-center gap-2">
            <UserIcon className="w-5 h-5 text-[#f0ed59]" />
            الاسم الكامل
          </label>
          {isEditing ? (
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full bg-[#081e38]/5 rounded-xl py-3 px-4 border-2 border-[#081e38]/10 focus:border-[#f0ed59] focus:outline-none transition-all text-gray-900"
              placeholder="أدخل اسمك الكامل"
            />
          ) : (
            <div className="bg-gray-50 rounded-xl py-3 px-4">
              <p className="text-gray-900">{user.name}</p>
            </div>
          )}
        </div>

        {/* Email Field */}
        <div className="bg-white rounded-2xl p-5 border-2 border-[#081e38]/10">
          <label className="block text-gray-700 font-medium mb-3 flex items-center gap-2">
            <Mail className="w-5 h-5 text-[#f0ed59]" />
            البريد الإلكتروني
          </label>
          {isEditing ? (
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full bg-[#081e38]/5 rounded-xl py-3 px-4 border-2 border-[#081e38]/10 focus:border-[#f0ed59] focus:outline-none transition-all text-gray-900"
              placeholder="أدخل بريدك الإلكتروني"
            />
          ) : (
            <div className="bg-gray-50 rounded-xl py-3 px-4">
              <p className="text-gray-900">{user.email}</p>
            </div>
          )}
        </div>

        {/* Account Status */}
        <div className="bg-gradient-to-br from-[#f0ed59] to-[#e0dd49] rounded-2xl p-5">
          <h3 className="text-[#081e38] font-bold mb-3">حالة الحساب</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[#081e38]/80 text-sm">نوع الحساب:</span>
              <span className="text-[#081e38] font-medium text-sm">
                {user.email === 'demo@sarlabarsouf.shop' ? 'حساب تجريبي' : 'حساب عادي'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#081e38]/80 text-sm">الحالة:</span>
              <span className="bg-green-500 text-white text-xs px-3 py-1 rounded-lg font-medium flex items-center gap-1">
                <Check className="w-3 h-3" />
                نشط
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        {isEditing && (
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={handleCancel}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-4 rounded-2xl font-medium transition-all"
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-[#f0ed59] to-[#e0dd49] hover:from-[#e0dd49] hover:to-[#d0cd39] text-[#081e38] py-4 rounded-2xl font-medium transition-all shadow-lg flex items-center justify-center gap-2"
            >
              <Save className="w-5 h-5" />
              حفظ التغييرات
            </button>
          </div>
        )}
      </form>

      {/* Additional Info */}
      <div className="px-4 pt-4 pb-6">
        <div className="bg-white rounded-2xl p-5 border-2 border-[#081e38]/10">
          <h3 className="text-gray-900 font-bold mb-3">معلومات إضافية</h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">تاريخ التسجيل:</span>
              <span className="text-gray-900 font-medium">فبراير 2026</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">آخر تحديث:</span>
              <span className="text-gray-900 font-medium">اليوم</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-gray-600">رقم الحساب:</span>
              <span className="text-gray-900 font-medium font-mono">#{Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Privacy Note */}
      <div className="px-4 pb-6">
        <div className="bg-[#081e38]/5 rounded-2xl p-4 border border-[#081e38]/10">
          <p className="text-gray-700 text-xs leading-relaxed text-center">
            🔒 جميع معلوماتك الشخصية محمية ومشفرة. نحن لا نشارك بياناتك مع أي جهة خارجية.
          </p>
        </div>
      </div>
    </div>
  );
}
