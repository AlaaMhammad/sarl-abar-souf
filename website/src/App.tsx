import { RouterProvider } from 'react-router';
import { router } from './routes';

// تحديث أيقونة التطبيق
if (typeof document !== 'undefined') {
  document.title = '🛡️ SARL ABAR SOUF - حراسة ليلية للمحلات';
  
  const oldLinks = document.querySelectorAll("link[rel*='icon']");
  oldLinks.forEach(link => link.remove());
  
  const link = document.createElement('link');
  link.rel = 'icon';
  link.href = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='0.9em' font-size='90'>🛡️</text></svg>";
  document.head.appendChild(link);
}

export type ServiceType = 'night-guard' | 'intensive-guard' | 'camera-guard' | 'patrol-guard' | 'alarm-guard';

export interface Order {
  id: string;
  serviceType: ServiceType;
  date: string;
  time: string;
  address: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  price: number;
  details?: string;
  numberOfPeople?: number;
  tourDuration?: string;
  pickupLocation?: string;
  specialRequests?: string;
}

export interface User {
  name: string;
  email: string;
  photoURL: string;
}

export const defaultOrders: Order[] = [
  {
    id: '1',
    serviceType: 'night-guard',
    date: '2024-12-15',
    time: '22:00',
    address: 'حي النرجس، الريا��',
    status: 'pending',
    price: 350,
    details: 'حراسة ليلية لمحل تجاري',
    numberOfPeople: 1,
    tourDuration: '8 ساعات',
    pickupLocation: 'حي النرجس',
    specialRequests: 'المحل يحتوي على بضائع ثمينة'
  },
  {
    id: '2',
    serviceType: 'intensive-guard',
    date: '2024-12-10',
    time: '20:00',
    address: 'شارع التحلية، جدة',
    status: 'completed',
    price: 600,
    details: 'حراسة مشددة لمحل مجوهرات',
    numberOfPeople: 2,
    tourDuration: '12 ساعة',
    pickupLocation: 'شارع التحلية'
  },
  {
    id: '3',
    serviceType: 'camera-guard',
    date: '2024-12-18',
    time: '21:00',
    address: 'طريق الملك فهد، الدمام',
    status: 'pending',
    price: 450,
    details: 'حراسة مع مراقبة بالكاميرات',
    numberOfPeople: 1,
    tourDuration: '10 ساعات',
    pickupLocation: 'طريق الملك فهد',
    specialRequests: 'توفير تسجيل فيديو كامل'
  },
  {
    id: '4',
    serviceType: 'patrol-guard',
    date: '2024-12-05',
    time: '23:00',
    address: 'شارع الأمير محمد، الخبر',
    status: 'completed',
    price: 550,
    details: 'دوريات أمنية كل ساعة',
    numberOfPeople: 2,
    tourDuration: '12 ساعة',
    pickupLocation: 'شارع الأمير محمد'
  },
  {
    id: '5',
    serviceType: 'alarm-guard',
    date: '2024-12-20',
    time: '22:00',
    address: 'حي الملقا، الرياض',
    status: 'in-progress',
    price: 400,
    details: 'حراسة مع نظام إنذار متطور',
    numberOfPeople: 1,
    tourDuration: '8 ساعات',
    pickupLocation: 'حي الملقا',
    specialRequests: 'إرسال تنبيهات عند أي حركة غير عادية'
  },
  {
    id: '6',
    serviceType: 'night-guard',
    date: '2024-11-28',
    time: '21:00',
    address: 'حي العليا، الرياض',
    status: 'completed',
    price: 350,
    details: 'حراسة ليلية لمطعم',
    numberOfPeople: 1,
    tourDuration: '10 ساعات',
    pickupLocation: 'حي العليا'
  }
];

export const DEMO_EMAIL = 'demo@sarlabarsouf.shop';
export const APP_VERSION = '2.0';

export default function App() {
  return <RouterProvider router={router} />;
}
