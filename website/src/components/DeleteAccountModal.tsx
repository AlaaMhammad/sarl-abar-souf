import { AlertTriangle, X } from 'lucide-react';

interface DeleteAccountModalProps {
  isOpen: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function DeleteAccountModal({ isOpen, onCancel, onConfirm }: DeleteAccountModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in" dir="rtl">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onCancel}
      ></div>

      {/* Modal */}
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden animate-scale-in">
        {/* Header with gradient */}
        <div className="bg-gradient-to-br from-red-500 to-red-600 p-6 text-white">
          <button
            onClick={onCancel}
            className="absolute top-4 left-4 w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4">
              <AlertTriangle className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold mb-2">تحذير!</h2>
            <p className="text-white/90 text-sm">أنت على وشك حذف حسابك</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div className="bg-red-50 rounded-2xl p-4 border-2 border-red-100">
            <h3 className="text-red-900 font-bold mb-2">سيتم حذف البيانات التالية نهائياً:</h3>
            <ul className="space-y-2 text-sm text-red-800">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                معلومات حسابك الشخصية
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                جميع حجوزاتك السابقة
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                سجل الخدمات المكتملة
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                إعداداتك وتفضيلاتك
              </li>
            </ul>
          </div>

          <div className="bg-[#f0ed59]/20 rounded-2xl p-4 border-2 border-[#f0ed59]/30">
            <p className="text-[#081e38] text-sm text-center font-medium">
              ⚠️ هذا الإجراء لا يمكن التراجع عنه
            </p>
          </div>

          <p className="text-gray-600 text-sm text-center">
            إذا كنت متأكداً من رغبتك في حذف حسابك، اضغط على "تأكيد الحذف" أدناه.
          </p>
        </div>

        {/* Actions */}
        <div className="p-6 pt-0 space-y-3">
          <button
            onClick={onConfirm}
            className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-2xl py-4 font-medium transition-all shadow-lg flex items-center justify-center gap-2"
          >
            <AlertTriangle className="w-5 h-5" />
            تأكيد الحذف
          </button>
          
          <button
            onClick={onCancel}
            className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-2xl py-4 font-medium transition-all"
          >
            إلغاء
          </button>
        </div>

        {/* Footer note */}
        <div className="px-6 pb-6">
          <p className="text-xs text-gray-500 text-center">
            إذا كنت تواجه مشكلة، يمكنك التواصل مع الدعم بدلاً من حذف الحساب
          </p>
        </div>
      </div>
    </div>
  );
}
