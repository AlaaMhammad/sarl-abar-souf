# المكتبات المطلوبة 📦

للتأكد من عمل جميع ميزات الموقع والتطبيق، يجب تثبيت المكتبات التالية:

## المكتبات الأساسية ✅

### 1. React Router
\`\`\`bash
npm install react-router
# أو
yarn add react-router
\`\`\`

**الاستخدام:** للتنقل بين الصفحات (Landing Page, Blog, Contact, App)

---

### 2. React Markdown
\`\`\`bash
npm install react-markdown
# أو
yarn add react-markdown
\`\`\`

**الاستخدام:** لعرض محتوى المقالات بتنسيق Markdown

---

### 3. React Syntax Highlighter
\`\`\`bash
npm install react-syntax-highlighter @types/react-syntax-highlighter
# أو
yarn add react-syntax-highlighter @types/react-syntax-highlighter
\`\`\`

**الاستخدام:** لتنسيق أكواد البرمجة في المقالات بألوان احترافية

---

## المكتبات المُثبتة مسبقاً ✅

هذه المكتبات مُثبتة افتراضياً في المشروع:

- ✅ **React** - المكتبة الأساسية
- ✅ **TypeScript** - للأمان والـ type safety
- ✅ **Tailwind CSS v4** - للتصميم
- ✅ **Lucide React** - للأيقونات

---

## الأوامر السريعة 🚀

### تثبيت جميع المكتبات دفعة واحدة:

#### باستخدام npm:
\`\`\`bash
npm install react-router react-markdown react-syntax-highlighter @types/react-syntax-highlighter
\`\`\`

#### باستخدام yarn:
\`\`\`bash
yarn add react-router react-markdown react-syntax-highlighter @types/react-syntax-highlighter
\`\`\`

---

## التحقق من التثبيت ✔️

بعد التثبيت، يجب أن تعمل الميزات التالية:

### في المدونة:
- ✅ التنقل بين الصفحات بدون إعادة تحميل
- ✅ عرض المقالات بتنسيق جميل
- ✅ أكواد البرمجة ملونة ومنسقة

### في الموقع:
- ✅ التنقل السلس بين (Home, Blog, Contact, App)
- ✅ URL يتغير مع كل صفحة
- ✅ زر الرجوع من المتصفح يعمل

---

## ملاحظات مهمة 📝

### React Router:
- استخدمنا `react-router` وليس `react-router-dom` لأنه أحدث
- الـ routing يعمل بنظام Data Router
- كل route له component خاص

### React Markdown:
- يدعم جميع عناصر Markdown الأساسية
- يمكن تخصيص التنسيق عبر CSS
- يدعم Components مخصصة

### Syntax Highlighter:
- استخدمنا theme `vscDarkPlus` (VS Code Dark)
- يدعم أكثر من 100 لغة برمجة
- يعمل بشكل ممتاز مع TypeScript و JavaScript و JSX

---

## الإصدارات الموصى بها 🔢

\`\`\`json
{
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router": "^6.28.0",
    "react-markdown": "^9.0.1",
    "react-syntax-highlighter": "^15.5.0",
    "lucide-react": "^0.468.0"
  },
  "devDependencies": {
    "@types/react": "^18.3.12",
    "@types/react-dom": "^18.3.1",
    "@types/react-syntax-highlighter": "^15.5.13",
    "typescript": "^5.6.2",
    "tailwindcss": "^4.0.0",
    "vite": "^6.0.3"
  }
}
\`\`\`

---

## استكشاف الأخطاء 🔧

### إذا ظهرت أخطاء TypeScript:
\`\`\`bash
npm install --save-dev @types/react-syntax-highlighter
\`\`\`

### إذا لم يعمل الـ routing:
- تأكد من استيراد `RouterProvider` من `react-router`
- تأكد من استيراد `Link` من `react-router` وليس `react-router-dom`

### إذا لم تظهر أكواد البرمجة ملونة:
- تأكد من استيراد الـ style: `import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'`
- تأكد من استخدام `SyntaxHighlighter` بشكل صحيح

---

## الدعم 💬

إذا واجهت أي مشكلة في التثبيت أو التشغيل:

1. تأكد من حذف `node_modules` وإعادة التثبيت:
   \`\`\`bash
   rm -rf node_modules
   npm install
   \`\`\`

2. تأكد من تحديث npm/yarn:
   \`\`\`bash
   npm install -g npm@latest
   # أو
   yarn set version latest
   \`\`\`

3. تواصل مع **Hoska Dev** للمساعدة:
   - 🌐 https://hoskadev.com
   - 📧 contact@hoskadev.com

---

**تطوير بواسطة Hoska Dev** 🚀
https://hoskadev.com
