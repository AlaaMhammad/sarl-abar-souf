import { User } from '../App';
import { ChevronLeft, User as UserIcon, LogOut, Trash2, Info, HelpCircle, Shield, FileText, Phone, Mail, MapPin } from 'lucide-react';

interface ProfileProps {
  user: User;
  onLogout: () => void;
  onDeleteAccount: () => void;
  onAccountInfo: () => void;
  onHelp: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
}

export function Profile({ user, onLogout, onDeleteAccount, onAccountInfo, onHelp, onPrivacy, onTerms }: ProfileProps) {
  const menuItems = [
    {
      icon: UserIcon,
      title: 'معلومات الحساب',
      description: 'عرض وتعديل بياناتك الشخصية',
      action: onAccountInfo,
      color: 'from-[#081e38] to-[#0a2545]'
    },
    {
      icon: HelpCircle,
      title: 'المساعدة والدعم',
      description: 'الأسئلة الشائعة وطرق التواصل',
      action: onHelp,
      color: 'from-[#0a2545] to-[#0c2d52]'
    },
    {
      icon: Shield,
      title: 'سياسة الخصوصية',
      description: 'كيف نحمي بياناتك الشخصية',
      action: onPrivacy,
      color: 'from-[#0c2d52] to-[#081e38]'
    },
    {
      icon: FileText,
      title: 'الشروط والأحكام',
      description: 'شروط استخدام التطبيق',
      action: onTerms,
      color: 'from-[#081e38] to-[#0c2d52]'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-gray-100 to-gray-50 pb-24" dir="rtl">
      {/* Header with User Info */}
      <div className="bg-gradient-to-br from-[#081e38] via-[#0a2545] to-[#0c2d52] px-4 py-8">
        <div className="text-center">
          {/* User Avatar */}
          <div className="relative inline-block mb-4">
            <div className="absolute inset-0 bg-[#f0ed59] rounded-full blur-xl opacity-50"></div>
            <img 
              src={user.photoURL} 
              alt={user.name}
              className="relative w-24 h-24 rounded-full border-4 border-[#f0ed59] shadow-2xl"
            />
            <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-[#f0ed59] rounded-full flex items-center justify-center border-2 border-[#081e38]">
              <span className="text-lg">🛡️</span>
            </div>
          </div>
          
          <h1 className="text-white text-2xl font-bold mb-1">{user.name}</h1>
          <p className="text-white/70 text-sm mb-4">{user.email}</p>
          
          {/* Quick Stats */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 inline-block">
            <div className="flex items-center gap-6">
              <div className="text-center">
                <div className="text-[#f0ed59] text-xl font-bold">عضو نشط</div>
                <div className="text-white/70 text-xs">الحالة</div>
              </div>
              <div className="w-px h-10 bg-white/20"></div>
              <div className="text-center">
                <div className="text-[#f0ed59] text-xl font-bold">🛡️</div>
                <div className="text-white/70 text-xs">حماية موثوقة</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="px-4 py-6 space-y-3">
        <h2 className="text-gray-900 font-bold mb-4 px-2">الإعدادات والمعلومات</h2>
        
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <button
              key={index}
              onClick={item.action}
              className="w-full bg-white rounded-2xl p-4 flex items-center gap-4 hover:shadow-lg transition-all border-2 border-[#081e38]/10 hover:border-[#f0ed59] group"
            >
              <div className={`w-12 h-12 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 text-right">
                <h3 className="text-gray-900 font-bold text-sm">{item.title}</h3>
                <p className="text-gray-500 text-xs mt-0.5">{item.description}</p>
              </div>
              <ChevronLeft className="w-5 h-5 text-gray-400 group-hover:text-[#f0ed59] group-hover:translate-x-1 transition-all" />
            </button>
          );
        })}
      </div>

      {/* Contact Section */}
      <div className="px-4 mb-6">
        <div className="bg-gradient-to-br from-[#f0ed59] to-[#e0dd49] rounded-2xl p-5">
          <h3 className="text-[#081e38] font-bold mb-3 flex items-center gap-2">
            <Phone className="w-5 h-5" />
            تواصل معنا
          </h3>
          <div className="space-y-2 text-[#081e38]">
            <div className="flex items-center gap-2 text-sm">
              <Phone className="w-4 h-4" />
              <span>+966 50 123 4567</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Mail className="w-4 h-4" />
              <span>info@sarlabarsouf.shop</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="w-4 h-4" />
              <span>الرياض، المملكة العربية السعودية</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-4 space-y-3">
        <button
          onClick={onLogout}
          className="w-full bg-gradient-to-r from-[#081e38] to-[#0a2545] hover:from-[#0a2545] hover:to-[#0c2d52] text-white py-4 rounded-2xl flex items-center justify-center gap-2 font-medium transition-all shadow-lg"
        >
          <LogOut className="w-5 h-5" />
          تسجيل الخروج
        </button>

        <button
          onClick={onDeleteAccount}
          className="w-full bg-red-50 hover:bg-red-100 text-red-600 py-4 rounded-2xl flex items-center justify-center gap-2 font-medium transition-all border-2 border-red-200 hover:border-red-300"
        >
          <Trash2 className="w-5 h-5" />
          حذف الحساب
        </button>
      </div>

      {/* App Version */}
      <div className="text-center mt-8 px-4">
        <p className="text-gray-400 text-xs">SARL ABAR SOUF v1.0.0</p>
        <p className="text-gray-400 text-xs mt-1">حراسة ليلية للمحلات 🛡️</p>
      </div>
    </div>
  );
}