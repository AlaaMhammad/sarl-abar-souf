export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  tags: string[];
}

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    slug: 'react-native-security-apps',
    title: 'بناء تطبيقات الأمن والحراسة باستخدام React Native: دليل شامل للمطورين',
    excerpt: 'تعرف على كيفية تطوير تطبيقات الأمن والحراسة الاحترافية باستخدام React Native، مع أمثلة عملية من مشاريع Hoska Dev الناجحة',
    author: 'فريق Hoska Dev',
    date: '2024-02-01',
    readTime: '12 دقيقة',
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1200&h=600&fit=crop',
    tags: ['React Native', 'تطوير التطبيقات', 'Hoska Dev'],
    content: `
# بناء تطبيقات الأمن والحراسة باستخدام React Native: دليل شامل للمطورين

في عالم التطوير الحديث، أصبح بناء تطبيقات الأمن والحراسة أمراً حيوياً للعديد من الشركات والمؤسسات. في **[Hoska Dev](https://hoskadev.com)**, قمنا بتطوير العديد من التطبيقات المتخصصة في مجال الأمن والحراسة، ونود مشاركة خبراتنا معكم.

## لماذا React Native لتطبيقات الأمن والحراسة؟

React Native يوفر مجموعة من المزايا التي تجعله الخيار الأمثل لتطوير تطبيقات الأمن:

### 1. التطوير عبر المنصات (Cross-Platform)

واحدة من أكبر مزايا React Native هي القدرة على كتابة كود واحد يعمل على iOS و Android معاً. في **Hoska Dev**، نستخدم هذه الميزة لتوفير الوقت والتكاليف على عملائنا.

\`\`\`javascript
import { Platform, StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
      },
      android: {
        elevation: 5,
      },
    }),
  },
});
\`\`\`

### 2. الأداء العالي

تطبيقات الأمن تتطلب أداءً عالياً واستجابة سريعة. React Native يستخدم الـ Native Components مما يضمن أداءً قريباً جداً من التطبيقات المبنية بشكل كامل بـ Native Code.

## مكونات أساسية لتطبيق الحراسة

عند تطوير تطبيق حراسة احترافي مثل SARL ABAR SOUF، نحتاج إلى عدة مكونات أساسية:

### 1. نظام المصادقة والأمان

الأمان هو الأولوية القصوى في تطبيقات الحراسة. في **[Hoska Dev](https://hoskadev.com)**, نستخدم أحدث تقنيات التشفير:

\`\`\`javascript
import AsyncStorage from '@react-native-async-storage/async-storage';
import CryptoJS from 'crypto-js';

// تخزين بيانات المستخدم بشكل آمن
const secureStorage = {
  async setItem(key, value) {
    const encrypted = CryptoJS.AES.encrypt(
      JSON.stringify(value),
      'your-secret-key'
    ).toString();
    await AsyncStorage.setItem(key, encrypted);
  },
  
  async getItem(key) {
    const encrypted = await AsyncStorage.getItem(key);
    if (!encrypted) return null;
    
    const decrypted = CryptoJS.AES.decrypt(
      encrypted,
      'your-secret-key'
    ).toString(CryptoJS.enc.Utf8);
    
    return JSON.parse(decrypted);
  }
};
\`\`\`

### 2. نظام الإشعارات الفورية

الإشعارات الفورية ضرورية لتنبيه العملاء بأي أحداث أمنية. نستخدم Firebase Cloud Messaging:

\`\`\`javascript
import messaging from '@react-native-firebase/messaging';

// طلب إذن الإشعارات
async function requestUserPermission() {
  const authStatus = await messaging().requestPermission();
  const enabled =
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL;

  if (enabled) {
    console.log('Authorization status:', authStatus);
  }
}

// الاستماع للإشعارات
messaging().onMessage(async remoteMessage => {
  Alert.alert('تنبيه أمني', remoteMessage.notification.body);
});
\`\`\`

### 3. تتبع الموقع الجغرافي

تتبع موقع الحراس ضروري لضمان تقديم الخدمة بشكل صحيح:

\`\`\`javascript
import Geolocation from '@react-native-community/geolocation';

const trackGuardLocation = () => {
  const watchId = Geolocation.watchPosition(
    (position) => {
      const { latitude, longitude } = position.coords;
      // إرسال الموقع إلى الخادم
      sendLocationToServer(latitude, longitude);
    },
    (error) => console.log(error),
    { enableHighAccuracy: true, distanceFilter: 10 }
  );
  
  return watchId;
};
\`\`\`

## التكامل مع أنظمة الكاميرات

في **Hoska Dev**، قمنا بتطوير حلول متكاملة للربط مع أنظمة الكاميرات:

\`\`\`javascript
import { RTCPeerConnection, RTCView } from 'react-native-webrtc';

const CameraStream = ({ streamUrl }) => {
  const [stream, setStream] = useState(null);

  useEffect(() => {
    const pc = new RTCPeerConnection({
      iceServers: [{ urls: 'stun:stun.l.google.com:19302' }]
    });

    // إعداد البث المباشر
    pc.addTransceiver('video', { direction: 'recvonly' });
    
    pc.ontrack = (event) => {
      setStream(event.streams[0]);
    };

    return () => pc.close();
  }, [streamUrl]);

  return (
    <RTCView
      streamURL={stream?.toURL()}
      style={styles.cameraView}
    />
  );
};
\`\`\`

## إدارة الحالة (State Management)

لإدارة حالة معقدة في تطبيقات الأمن، نستخدم Redux Toolkit:

\`\`\`javascript
import { createSlice } from '@reduxjs/toolkit';

const guardSlice = createSlice({
  name: 'guards',
  initialState: {
    activeGuards: [],
    bookings: [],
    alerts: []
  },
  reducers: {
    addGuard: (state, action) => {
      state.activeGuards.push(action.payload);
    },
    addBooking: (state, action) => {
      state.bookings.push(action.payload);
    },
    triggerAlert: (state, action) => {
      state.alerts.push({
        id: Date.now(),
        ...action.payload,
        timestamp: new Date().toISOString()
      });
    }
  }
});

export const { addGuard, addBooking, triggerAlert } = guardSlice.actions;
export default guardSlice.reducer;
\`\`\`

## تحسين الأداء ��التجربة

في **[Hoska Dev](https://hoskadev.com)**, نهتم بشدة بتحسين أداء التطبيقات:

### 1. استخدام React.memo

\`\`\`javascript
const GuardCard = React.memo(({ guard }) => {
  return (
    <View style={styles.card}>
      <Text>{guard.name}</Text>
      <Text>{guard.status}</Text>
    </View>
  );
}, (prevProps, nextProps) => {
  return prevProps.guard.id === nextProps.guard.id &&
         prevProps.guard.status === nextProps.guard.status;
});
\`\`\`

### 2. Lazy Loading للصور

\`\`\`javascript
import FastImage from 'react-native-fast-image';

const GuardAvatar = ({ imageUrl }) => (
  <FastImage
    style={styles.avatar}
    source={{
      uri: imageUrl,
      priority: FastImage.priority.normal,
    }}
    resizeMode={FastImage.resizeMode.cover}
  />
);
\`\`\`

## الاختبار والجودة

في **Hoska Dev**، نؤمن بأهمية الاختبار:

\`\`\`javascript
import { render, fireEvent } from '@testing-library/react-native';
import BookingScreen from './BookingScreen';

describe('BookingScreen', () => {
  it('should submit booking correctly', () => {
    const onSubmit = jest.fn();
    const { getByText, getByPlaceholderText } = render(
      <BookingScreen onSubmit={onSubmit} />
    );
    
    fireEvent.changeText(
      getByPlaceholderText('العنوان'),
      'حي النرجس، الرياض'
    );
    
    fireEvent.press(getByText('تأكيد الحجز'));
    
    expect(onSubmit).toHaveBeenCalled();
  });
});
\`\`\`

## التكامل مع الخلفية (Backend)

نستخدم Axios للتواصل مع الخادم:

\`\`\`javascript
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://sarlabarsouf.shop/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  }
});

// Interceptor للمصادقة
api.interceptors.request.use(async (config) => {
  const token = await secureStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = \`Bearer \${token}\`;
  }
  return config;
});

// دالة حجز خدمة
export const bookGuardService = async (bookingData) => {
  try {
    const response = await api.post('/bookings', bookingData);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'فشل الحجز');
  }
};
\`\`\`

## نصائح من خبراء Hoska Dev

بعد تطوير العديد من تطبيقات الأمن والحراسة، إليك أهم النصائح:

### 1. الأمان أولاً

- استخدم HTTPS دائماً
- قم بتشفير البيانات الحساسة
- تحقق من صلاحيات المستخدم في كل طلب
- استخدم JWT للم��ادقة

### 2. التجربة السلسة

- قلل عدد الخطوات المطلوبة للحجز
- استخدم الـ Loading States بشكل واضح
- وفر خيارات للحجز السريع
- استخدم الإكمال التلقائي للعناوين

### 3. الموثوقية

- أضف نظام إعادة المحاولة للطلبات الفاشلة
- احفظ البيانات محلياً كـ backup
- أضف رسائل خطأ واضحة ومفيدة

### 4. قابلية التوسع

- اتبع مبدأ Clean Code
- قسم الكود إلى مكونات قابلة لإعادة الاستخدام
- استخدم TypeScript لتقليل الأخطاء
- وثق الكود بشكل جيد

## الخلاصة

تطوير تطبيقات الأمن والحراسة يتطلب خبرة عميقة ومعرفة بأحدث التقنيات. في **[Hoska Dev](https://hoskadev.com)**, نفخر بخبرتنا في هذا المجال ونقدم حلولاً متكاملة لعملائنا.

إذا كنت تبحث عن شريك تقني موثوق لتطوير تطبيقك القادم، تواصل معنا عبر موقعنا **[hoskadev.com](https://hoskadev.com)** أو عبر قنوات التواصل الاجتماعي الخاصة بنا.

---

**عن Hoska Dev:**

Hoska Dev هي شركة متخصصة في تطوير التطبيقات والمواقع الإلكترونية. نقدم حلولاً تقنية متكاملة للشركات والمؤسسات في مختلف المجالات. لمعرفة المزيد عن خدماتنا، زر موقعنا على **[hoskadev.com](https://hoskadev.com)**.

**تابعنا على:**
- الموقع الإلكتروني: [hoskadev.com](https://hoskadev.com)
- LinkedIn: [Hoska Dev](https://linkedin.com/company/hoskadev)
- Twitter: [@HoskaDev](https://twitter.com/hoskadev)
- GitHub: [github.com/hoskadev](https://github.com/hoskadev)
    `
  },
  {
    id: '2',
    slug: 'typescript-best-practices',
    title: 'أفضل ممارسات TypeScript في المشاريع الكبيرة: تجربة Hoska Dev',
    excerpt: 'دليل شامل لاستخدام TypeScript بفعالية في المشاريع الكبيرة، مع أمثلة من مشاريع Hoska Dev الحقيقية',
    author: 'فريق Hoska Dev',
    date: '2024-01-25',
    readTime: '15 دقيقة',
    image: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=1200&h=600&fit=crop',
    tags: ['TypeScript', 'Best Practices', 'Hoska Dev'],
    content: `
# أفضل ممارسات TypeScript في المشاريع الكبيرة: تجربة Hoska Dev

في **[Hoska Dev](https://hoskadev.com)**، نستخدم TypeScript في جميع مشاريعنا الكبيرة. بعد سنوات من الخبرة، جمعنا أفض�� الممارسات التي تساعد على بناء تطبيقات قوية وقابلة للصيانة.

## لماذا TypeScript؟

قبل الدخول في التفاصيل، دعونا نفهم لماذا اختارت **Hoska Dev** TypeScript كلغة أساسية:

### 1. الأمان من الأخطاء

TypeScript يكتشف الأخطاء في وقت التطوير، مما يوفر ساعات من التصحيح:

\`\`\`typescript
// ❌ JavaScript - الخطأ يظهر في Runtime
function calculatePrice(price, discount) {
  return price - discount;
}

calculatePrice('100', 20); // "10020" - نتيجة خاطئة!

// ✅ TypeScript - الخطأ يظهر في وقت الكتابة
function calculatePrice(price: number, discount: number): number {
  return price - discount;
}

calculatePrice('100', 20); // Error: Argument of type 'string' is not assignable to parameter of type 'number'
\`\`\`

### 2. IntelliSense المتقدم

في **[Hoska Dev](https://hoskadev.com)**، نقدر الوقت. TypeScript يوفر IntelliSense قوي يسرع عملية التطوير:

\`\`\`typescript
interface Guard {
  id: string;
  name: string;
  phone: string;
  rating: number;
  isAvailable: boolean;
}

const guard: Guard = {
  // VS Code يقترح جميع الخصائص المطلوبة
  id: '1',
  name: 'أحمد محمد',
  phone: '+966501234567',
  rating: 4.8,
  isAvailable: true
};
\`\`\`

## أنواع البيانات الأساسية (Basic Types)

### 1. استخدام Union Types بفعالية

\`\`\`typescript
// حالة الحجز
type BookingStatus = 'pending' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled';

interface Booking {
  id: string;
  serviceType: 'night-guard' | 'intensive-guard' | 'camera-guard';
  status: BookingStatus;
  date: string;
}

function updateBookingStatus(
  bookingId: string,
  newStatus: BookingStatus
): void {
  // TypeScript يضمن أن newStatus هو قيمة صحيحة
  console.log(\`Updating booking \${bookingId} to \${newStatus}\`);
}

// ✅ صحيح
updateBookingStatus('123', 'confirmed');

// ❌ خطأ
updateBookingStatus('123', 'invalid'); // Error: Argument of type '"invalid"' is not assignable
\`\`\`

### 2. Utility Types المفيدة

في **Hoska Dev**، نستخدم Utility Types بكثرة:

\`\`\`typescript
interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
}

// Partial - جعل جميع الخصائص اختيارية
type UserUpdate = Partial<User>;

function updateUser(userId: string, updates: UserUpdate) {
  // يمكن تحديث أي خاصية بدون الحاجة لتحديث الكل
}

updateUser('123', { name: 'أحمد الجديد' }); // ✅

// Pick - اختيار خصائص محددة
type UserProfile = Pick<User, 'id' | 'name' | 'email'>;

// Omit - استبعاد خصائص
type UserWithoutPassword = Omit<User, 'password'>;

// Readonly - جعل الكائن للقراءة فقط
type ReadonlyUser = Readonly<User>;

const user: ReadonlyUser = {
  id: '1',
  name: 'محمد',
  email: 'mohamed@example.com',
  password: 'hashed',
  createdAt: new Date(),
  updatedAt: new Date()
};

user.name = 'أحمد'; // ❌ Error: Cannot assign to 'name' because it is a read-only property
\`\`\`

## Interfaces vs Types

في **[Hoska Dev](https://hoskadev.com)**، لدينا قواعد واضحة:

### استخدم Interface للكائنات

\`\`\`typescript
// ✅ جيد - استخدم interface للكائنات
interface GuardService {
  id: string;
  name: string;
  price: number;
  duration: number;
  features: string[];
}

// يمكن توسيع Interface
interface PremiumGuardService extends GuardService {
  priority: 'high' | 'urgent';
  dedicatedManager: string;
}
\`\`\`

### استخدم Type للـ Unions والـ Intersections

\`\`\`typescript
// ✅ جيد - استخدم type للـ unions
type PaymentMethod = 'cash' | 'card' | 'bank-transfer';

type ServiceType = 'night-guard' | 'intensive-guard' | 'camera-guard';

// Intersection Types
type TimestampedEntity = {
  createdAt: Date;
  updatedAt: Date;
};

type AuditableEntity = {
  createdBy: string;
  updatedBy: string;
};

type FullyTrackedEntity = TimestampedEntity & AuditableEntity;

interface Booking extends FullyTrackedEntity {
  id: string;
  userId: string;
  serviceType: ServiceType;
}
\`\`\`

## Generics - القوة الحقيقية لـ TypeScript

Generics تسمح بكتابة كود قابل لإعادة الاستخدام. في **Hoska Dev**، نستخدمها بكثرة:

### 1. دالة عامة للاستدعاءات

\`\`\`typescript
// دالة عامة للتعامل مع API responses
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
  timestamp: Date;
}

async function fetchData<T>(url: string): Promise<ApiResponse<T>> {
  const response = await fetch(url);
  return response.json();
}

// الاستخدام مع أنواع مختلفة
interface Booking {
  id: string;
  date: string;
  status: string;
}

const bookingResponse = await fetchData<Booking>('/api/bookings/123');
// TypeScript يعرف أن bookingResponse.data هو من نوع Booking

const bookingsResponse = await fetchData<Booking[]>('/api/bookings');
// TypeScript يعرف أن bookingsResponse.data هو Array من Booking
\`\`\`

### 2. مكون React Generic

\`\`\`typescript
// مكون List عا��
interface ListProps<T> {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
  keyExtractor: (item: T) => string;
}

function List<T>({ items, renderItem, keyExtractor }: ListProps<T>) {
  return (
    <div>
      {items.map(item => (
        <div key={keyExtractor(item)}>
          {renderItem(item)}
        </div>
      ))}
    </div>
  );
}

// الاستخدام
interface Guard {
  id: string;
  name: string;
  rating: number;
}

<List<Guard>
  items={guards}
  renderItem={(guard) => (
    <div>
      <h3>{guard.name}</h3>
      <p>التقييم: {guard.rating}</p>
    </div>
  )}
  keyExtractor={(guard) => guard.id}
/>
\`\`\`

## Type Guards - حماية إضافية

Type Guards تساعد في التحقق من الأنواع في Runtime:

\`\`\`typescript
// User Type Guard
function isUser(obj: any): obj is User {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    typeof obj.id === 'string' &&
    typeof obj.name === 'string' &&
    typeof obj.email === 'string'
  );
}

// Guard Type Guard
interface Guard {
  id: string;
  name: string;
  experience: number;
}

function isGuard(obj: any): obj is Guard {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    typeof obj.id === 'string' &&
    typeof obj.name === 'string' &&
    typeof obj.experience === 'number'
  );
}

// استخدام Type Guards
function processEntity(entity: unknown) {
  if (isUser(entity)) {
    // TypeScript يعرف أن entity هنا User
    console.log(\`User: \${entity.name}\`);
  } else if (isGuard(entity)) {
    // TypeScript يعرف أن entity هنا Guard
    console.log(\`Guard: \${entity.name}, Experience: \${entity.experience} years\`);
  } else {
    console.log('Unknown entity type');
  }
}
\`\`\`

## Enums - متى تستخدمها؟

في **[Hoska Dev](https://hoskadev.com)**، نفضل const enums للأداء:

\`\`\`typescript
// ❌ تجنب - Regular Enum يولد كود JavaScript إضافي
enum ServiceType {
  NightGuard = 'night-guard',
  IntensiveGuard = 'intensive-guard',
  CameraGuard = 'camera-guard'
}

// ✅ أفضل - const enum لا يولد كود إضافي
const enum ServiceType {
  NightGuard = 'night-guard',
  IntensiveGuard = 'intensive-guard',
  CameraGuard = 'camera-guard'
}

// ✅ الأفضل - استخدم union types
type ServiceType = 'night-guard' | 'intensive-guard' | 'camera-guard';
\`\`\`

## Strict Mode - الوضع الصارم

في **Hoska Dev**، نفعل جميع خيارات strict mode:

\`\`\`json
// tsconfig.json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "strictBindCallApply": true,
    "strictPropertyInitialization": true,
    "noImplicitThis": true,
    "alwaysStrict": true
  }
}
\`\`\`

### التعامل مع null و undefined

\`\`\`typescript
// ❌ سيء - قد يسبب خطأ
function greetUser(user: User) {
  console.log(\`Hello, \${user.name.toUpperCase()}\`); // قد يكون user.name غير موجود
}

// ✅ جيد - التحقق من null
function greetUser(user: User | null) {
  if (user && user.name) {
    console.log(\`Hello, \${user.name.toUpperCase()}\`);
  } else {
    console.log('Hello, Guest');
  }
}

// ✅ أفضل - استخدم Optional Chaining
function greetUser(user: User | null) {
  console.log(\`Hello, \${user?.name?.toUpperCase() ?? 'Guest'}\`);
}
\`\`\`

## مثال عملي: نظام الحجوزات

دعونا نبني نظام حجوزات كامل باستخدام TypeScript:

\`\`\`typescript
// الأنواع الأساسية
type ServiceType = 'night-guard' | 'intensive-guard' | 'camera-guard' | 'patrol-guard' | 'alarm-guard';
type BookingStatus = 'pending' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled';
type PaymentStatus = 'unpaid' | 'paid' | 'refunded';

// Interface للخدمة
interface Service {
  id: string;
  type: ServiceType;
  name: string;
  description: string;
  basePrice: number;
  features: string[];
  minDuration: number;
  maxDuration: number;
}

// Interface للحجز
interface Booking {
  id: string;
  userId: string;
  serviceId: string;
  date: Date;
  time: string;
  duration: number;
  numberOfGuards: number;
  address: string;
  specialRequests?: string;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  totalPrice: number;
  createdAt: Date;
  updatedAt: Date;
}

// Type للبيانات المطلوبة لإنشاء حجز جديد
type CreateBookingInput = Omit<
  Booking,
  'id' | 'status' | 'paymentStatus' | 'createdAt' | 'updatedAt'
>;

// Class لإدارة الحجوزات
class BookingManager {
  private bookings: Map<string, Booking> = new Map();

  create(input: CreateBookingInput): Booking {
    const booking: Booking = {
      ...input,
      id: this.generateId(),
      status: 'pending',
      paymentStatus: 'unpaid',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.bookings.set(booking.id, booking);
    return booking;
  }

  updateStatus(
    bookingId: string,
    newStatus: BookingStatus
  ): Booking | null {
    const booking = this.bookings.get(bookingId);
    
    if (!booking) {
      return null;
    }

    booking.status = newStatus;
    booking.updatedAt = new Date();
    
    return booking;
  }

  getById(bookingId: string): Booking | undefined {
    return this.bookings.get(bookingId);
  }

  getByUserId(userId: string): Booking[] {
    return Array.from(this.bookings.values())
      .filter(booking => booking.userId === userId);
  }

  private generateId(): string {
    return \`booking_\${Date.now()}_\${Math.random().toString(36).substr(2, 9)}\`;
  }
}

// استخدام النظام
const manager = new BookingManager();

const newBooking = manager.create({
  userId: 'user_123',
  serviceId: 'service_456',
  date: new Date('2024-12-15'),
  time: '22:00',
  duration: 8,
  numberOfGuards: 2,
  address: 'حي النرجس، الرياض',
  specialRequests: 'المحل يحتوي على بضائع ثمينة',
  totalPrice: 690
});

console.log('Booking created:', newBooking);

manager.updateStatus(newBooking.id, 'confirmed');
\`\`\`

## نصائح من خبراء Hoska Dev

بعد سنوات من استخدام TypeScript في **[Hoska Dev](https://hoskadev.com)**:

### 1. لا تستخدم any

\`\`\`typescript
// ❌ سيء جداً
function processData(data: any) {
  return data.value.toUpperCase();
}

// ✅ جيد
function processData(data: { value: string }) {
  return data.value.toUpperCase();
}

// ✅ أفضل - استخدم unknown ثم Type Guard
function processData(data: unknown) {
  if (
    typeof data === 'object' &&
    data !== null &&
    'value' in data &&
    typeof (data as any).value === 'string'
  ) {
    return (data as { value: string }).value.toUpperCase();
  }
  throw new Error('Invalid data format');
}
\`\`\`

### 2. استخدم readonly عندما يكون مناسباً

\`\`\`typescript
interface Config {
  readonly apiUrl: string;
  readonly timeout: number;
  readonly maxRetries: number;
}

const config: Config = {
  apiUrl: 'https://sarlabarsouf.shop/api',
  timeout: 10000,
  maxRetries: 3
};

config.apiUrl = 'https://evil.com'; // ❌ Error: Cannot assign to 'apiUrl'
\`\`\`

### 3. استخدم discriminated unions

\`\`\`typescript
// Pattern قوي جداً للتعامل مع حالات مختلفة
type ApiResult<T> =
  | { success: true; data: T }
  | { success: false; error: string };

function handleResult<T>(result: ApiResult<T>) {
  if (result.success) {
    // TypeScript يعرف أن result.data موجود
    console.log('Success:', result.data);
  } else {
    // TypeScript يعرف أن result.error موجود
    console.log('Error:', result.error);
  }
}
\`\`\`

## الخلاصة

TypeScript ليس مجرد JavaScript مع أنواع - إنه أداة قوية تحسن جودة الكود وتقلل الأخطاء. في **[Hoska Dev](https://hoskadev.com)**، نستخدم TypeScript في جميع مشاريعنا ونوصي به بشدة.

إذا كنت تبحث عن فريق محترف لتطوير مشروعك بـ TypeScript، تواصل معنا عبر **[hoskadev.com](https://hoskadev.com)**.

---

**عن Hoska Dev:**

Hoska Dev هي شركة رائدة في تطوير التطبيقات والمواقع باستخدام أحدث التقنيات. نقدم حلولاً تقنية متكاملة ومخصصة لكل عميل. زر موقعنا على **[hoskadev.com](https://hoskadev.com)** لمعرفة المزيد.

**تواصل معنا:**
- الموقع: [hoskadev.com](https://hoskadev.com)
- البريد: contact@hoskadev.com
- LinkedIn: [Hoska Dev](https://linkedin.com/company/hoskadev)
    `
  },
  {
    id: '3',
    slug: 'modern-web-development-2024',
    title: 'تطوير الويب الحديث في 2024: التقنيات والأدوات المستخدمة في Hoska Dev',
    excerpt: 'نظرة شاملة على أحدث تقنيات تطوير الويب وكيف نستخدمها في Hoska Dev لبناء تطبيقات عالية الأداء',
    author: 'فريق Hoska Dev',
    date: '2024-01-15',
    readTime: '18 دقيقة',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&h=600&fit=crop',
    tags: ['Web Development', 'React', 'Hoska Dev', 'Modern Tech'],
    content: `
# تطوير الويب الحديث في 2024: التقنيات والأدوات المستخدمة في Hoska Dev

في عالم يتطور بسرعة فائقة، يجب على المطورين مواكبة أحدث التقنيات والأدوات. في **[Hoska Dev](https://hoskadev.com)**، نفخر باستخدامنا لأحدث تقنيات تطوير الويب لتقديم حلول متطورة لعملائنا.

## مجموعة التقنيات (Tech Stack) في Hoska Dev

بعد تجربة العديد من التقنيات والأطر، استقرينا في **Hoska Dev** على مجموعة قوية من الأدوات:

### Frontend

1. **React 18+** - مع Server Components
2. **TypeScript** - للأمان وال type safety
3. **Tailwind CSS** - للتصميم السريع والمرن
4. **Next.js 14** - للـ SSR والـ SSG
5. **React Query** - لإدارة حالة الخادم

### Backend

1. **Node.js** مع **Express** أو **Fastify**
2. **PostgreSQL** للبيانات المنظمة
3. **Redis** للتخزين المؤقت
4. **Prisma** كـ ORM
5. **GraphQL** أو **tRPC** للـ API

## React 18: ميزات جديدة نستخدمها

في **[Hoska Dev](https://hoskadev.com)**، نستفيد من جميع ميزات React 18:

### 1. Automatic Batching

\`\`\`typescript
// في React 17، updates منفصلة
function handleClick() {
  setCount(c => c + 1);    // Re-render
  setFlag(f => !f);        // Re-render
  // إجمالي: 2 re-renders
}

// في React 18، automatic batching
function handleClick() {
  setCount(c => c + 1);
  setFlag(f => !f);
  // إجمالي: 1 re-render فقط! 🎉
}

// حتى في async functions
async function handleClick() {
  await fetchData();
  setCount(c => c + 1);
  setFlag(f => !f);
  // إجمالي: 1 re-render فقط!
}
\`\`\`

### 2. Transitions للتجربة السلسة

\`\`\`typescript
import { useState, useTransition } from 'react';

function SearchBookings() {
  const [isPending, startTransition] = useTransition();
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);

  function handleSearch(term: string) {
    setSearchTerm(term); // Urgent update
    
    startTransition(() => {
      // Non-urgent update - لن يعطل الـ UI
      const filtered = bookings.filter(b => 
        b.address.includes(term) || 
        b.details.includes(term)
      );
      setResults(filtered);
    });
  }

  return (
    <div>
      <input
        value={searchTerm}
        onChange={e => handleSearch(e.target.value)}
        placeholder="ابحث عن حجز..."
      />
      {isPending && <div>جاري البحث...</div>}
      <BookingList bookings={results} />
    </div>
  );
}
\`\`\`

### 3. Suspense للتحميل الذكي

\`\`\`typescript
import { Suspense } from 'react';

function BookingDetails({ bookingId }: { bookingId: string }) {
  return (
    <Suspense fallback={<BookingDetailsSkeleton />}>
      <BookingDetailsAsync bookingId={bookingId} />
    </Suspense>
  );
}

// مكون async يستخدم مكتبة مثل React Query
function BookingDetailsAsync({ bookingId }: { bookingId: string }) {
  const { data: booking } = useSuspenseQuery({
    queryKey: ['booking', bookingId],
    queryFn: () => fetchBooking(bookingId)
  });

  return (
    <div>
      <h2>{booking.serviceName}</h2>
      <p>{booking.address}</p>
      <p>{booking.date} - {booking.time}</p>
    </div>
  );
}
\`\`\`

## Next.js 14: App Router وServer Components

في **[Hoska Dev](https://hoskadev.com)**، ننتقل تدريجياً إلى App Router:

### 1. Server Components

\`\`\`typescript
// app/bookings/page.tsx
// Server Component - يعمل على الخادم فقط
async function BookingsPage() {
  // fetch مباشرة بدون useEffect
  const bookings = await fetchBookings();

  return (
    <div>
      <h1>الحجوزات</h1>
      <BookingsList bookings={bookings} />
    </div>
  );
}

// لا حاجة لـ getServerSideProps
export default BookingsPage;
\`\`\`

### 2. Server Actions

\`\`\`typescript
// app/bookings/actions.ts
'use server';

export async function createBooking(formData: FormData) {
  const booking = {
    serviceType: formData.get('serviceType'),
    date: formData.get('date'),
    time: formData.get('time'),
    address: formData.get('address'),
  };

  // حفظ في قاعدة البيانات
  const result = await db.bookings.create({ data: booking });
  
  revalidatePath('/bookings');
  return result;
}

// في المكون
'use client';

function BookingForm() {
  return (
    <form action={createBooking}>
      <input name="serviceType" />
      <input name="date" type="date" />
      <input name="time" type="time" />
      <textarea name="address" />
      <button type="submit">حجز الآن</button>
    </form>
  );
}
\`\`\`

### 3. Streaming والتحميل التدريجي

\`\`\`typescript
// app/bookings/[id]/page.tsx
import { Suspense } from 'react';

export default async function BookingPage({ 
  params 
}: { 
  params: { id: string } 
}) {
  return (
    <div>
      {/* يتم عرضها فوراً */}
      <BookingHeader bookingId={params.id} />
      
      {/* يتم تحميلها لاحقاً */}
      <Suspense fallback={<DetailsSkeleton />}>
        <BookingDetails bookingId={params.id} />
      </Suspense>
      
      <Suspense fallback={<CommentsSkeleton />}>
        <BookingComments bookingId={params.id} />
      </Suspense>
    </div>
  );
}
\`\`\`

## Tailwind CSS: التصميم السريع

في **[Hoska Dev](https://hoskadev.com)**، نستخدم Tailwind CSS في جميع المشاريع:

### 1. Utility-First Approach

\`\`\`tsx
// بدلاً من كتابة CSS منفصل
function BookingCard({ booking }) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
      <h3 className="text-xl font-bold text-gray-900 mb-2">
        {booking.serviceName}
      </h3>
      <p className="text-gray-600 mb-4">
        {booking.address}
      </p>
      <div className="flex items-center justify-between">
        <span className="text-2xl font-bold text-[#081e38]">
          {booking.price} ر.س
        </span>
        <button className="bg-[#f0ed59] hover:bg-[#e0dd49] text-[#081e38] px-6 py-2 rounded-lg font-bold transition-colors">
          التفاصيل
        </button>
      </div>
    </div>
  );
}
\`\`\`

### 2. تخصيص Theme

\`\`\`javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#081e38',
          light: '#0a2545',
          dark: '#06152a',
        },
        accent: {
          DEFAULT: '#f0ed59',
          light: '#f5f280',
          dark: '#e0dd49',
        },
      },
      fontFamily: {
        sans: ['Cairo', 'sans-serif'],
      },
      animation: {
        'slide-in': 'slideIn 0.3s ease-out',
        'fade-in': 'fadeIn 0.5s ease-in',
      },
      keyframes: {
        slideIn: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
};
\`\`\`

## React Query: إدارة حالة الخادم

في **[Hoska Dev](https://hoskadev.com)**، React Query أصبح أساسياً:

### 1. البيانات والتخزين المؤقت

\`\`\`typescript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

// Hook مخصص للحجوزات
function useBookings(userId: string) {
  return useQuery({
    queryKey: ['bookings', userId],
    queryFn: () => fetchBookings(userId),
    staleTime: 5 * 60 * 1000, // 5 دقائق
    cacheTime: 10 * 60 * 1000, // 10 دقائق
    refetchOnWindowFocus: true,
  });
}

// Hook للحجز الفردي
function useBooking(bookingId: string) {
  return useQuery({
    queryKey: ['booking', bookingId],
    queryFn: () => fetchBooking(bookingId),
    enabled: !!bookingId, // فقط إذا كان bookingId موجود
  });
}

// استخدام في المكون
function BookingsList() {
  const { data: bookings, isLoading, error } = useBookings('user_123');

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;

  return (
    <div>
      {bookings.map(booking => (
        <BookingCard key={booking.id} booking={booking} />
      ))}
    </div>
  );
}
\`\`\`

### 2. Mutations والتحديثات

\`\`\`typescript
function useCreateBooking() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (newBooking: CreateBookingInput) => 
      createBooking(newBooking),
    
    // Optimistic Update
    onMutate: async (newBooking) => {
      // إلغاء أي استعلامات قيد التنفيذ
      await queryClient.cancelQueries({ queryKey: ['bookings'] });

      // الحصول على البيانات السابقة
      const previousBookings = queryClient.getQueryData(['bookings']);

      // تحديث البيانات بشكل متفائل
      queryClient.setQueryData(['bookings'], (old: any) => [
        ...old,
        { ...newBooking, id: 'temp-id', status: 'pending' }
      ]);

      return { previousBookings };
    },
    
    // في حالة الخطأ، استعادة البيانات السابقة
    onError: (err, newBooking, context) => {
      queryClient.setQueryData(['bookings'], context?.previousBookings);
    },
    
    // بعد النجاح أو الفشل
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
    },
  });
}

// استخدام في المكون
function BookingForm() {
  const createBookingMutation = useCreateBooking();

  const handleSubmit = (formData: CreateBookingInput) => {
    createBookingMutation.mutate(formData, {
      onSuccess: (data) => {
        toast.success('تم الحجز بنجاح!');
        router.push(\`/bookings/\${data.id}\`);
      },
      onError: (error) => {
        toast.error('فشل الحجز. حاول مرة أخرى.');
      },
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* form fields */}
      <button 
        type="submit" 
        disabled={createBookingMutation.isPending}
      >
        {createBookingMutation.isPending ? 'جاري الحجز...' : 'تأكيد الحجز'}
      </button>
    </form>
  );
}
\`\`\`

## Performance Optimization

في **[Hoska Dev](https://hoskadev.com)**، الأداء أولوية:

### 1. Code Splitting

\`\`\`typescript
import dynamic from 'next/dynamic';

// تحميل مكون ثقيل فقط عند الحاجة
const HeavyMap = dynamic(() => import('./HeavyMap'), {
  loading: () => <MapSkeleton />,
  ssr: false, // لا تقم بالتحميل على الخادم
});

function BookingDetails() {
  const [showMap, setShowMap] = useState(false);

  return (
    <div>
      <BookingInfo />
      <button onClick={() => setShowMap(true)}>
        عرض الخريطة
      </button>
      {showMap && <HeavyMap />}
    </div>
  );
}
\`\`\`

### 2. Image Optimization

\`\`\`typescript
import Image from 'next/image';

function GuardProfile({ guard }) {
  return (
    <div>
      <Image
        src={guard.photoUrl}
        alt={guard.name}
        width={200}
        height={200}
        placeholder="blur"
        blurDataURL={guard.thumbnailUrl}
        priority={false} // lazy load by default
      />
      <h3>{guard.name}</h3>
    </div>
  );
}
\`\`\`

### 3. مذكرة (Memoization)

\`\`\`typescript
import { memo, useMemo, useCallback } from 'react';

// مكون مُحسّن
const BookingCard = memo(function BookingCard({ 
  booking,
  onSelect 
}: {
  booking: Booking;
  onSelect: (id: string) => void;
}) {
  const handleClick = useCallback(() => {
    onSelect(booking.id);
  }, [booking.id, onSelect]);

  const formattedDate = useMemo(() => {
    return new Intl.DateTimeFormat('ar-SA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date(booking.date));
  }, [booking.date]);

  return (
    <div onClick={handleClick}>
      <h3>{booking.serviceName}</h3>
      <p>{formattedDate}</p>
    </div>
  );
});

// استخدام في القائمة
function BookingsList({ bookings }: { bookings: Booking[] }) {
  const handleSelect = useCallback((id: string) => {
    router.push(\`/bookings/\${id}\`);
  }, []);

  return (
    <div>
      {bookings.map(booking => (
        <BookingCard
          key={booking.id}
          booking={booking}
          onSelect={handleSelect}
        />
      ))}
    </div>
  );
}
\`\`\`

## Testing في Hoska Dev

نحن في **[Hoska Dev](https://hoskadev.com)** نؤمن بأهمية الاختبار:

### 1. Unit Tests مع Vitest

\`\`\`typescript
import { describe, it, expect } from 'vitest';
import { calculateBookingPrice } from './bookingUtils';

describe('calculateBookingPrice', () => {
  it('should calculate price correctly for 8 hours', () => {
    const result = calculateBookingPrice({
      serviceType: 'night-guard',
      duration: 8,
      numberOfGuards: 1
    });
    
    expect(result).toBe(345); // 300 + 15% VAT
  });

  it('should apply discount for multiple guards', () => {
    const result = calculateBookingPrice({
      serviceType: 'night-guard',
      duration: 8,
      numberOfGuards: 3
    });
    
    expect(result).toBeLessThan(345 * 3);
  });
});
\`\`\`

### 2. Integration Tests مع Testing Library

\`\`\`typescript
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import BookingForm from './BookingForm';

describe('BookingForm', () => {
  it('should submit booking successfully', async () => {
    const onSubmit = jest.fn();
    const queryClient = new QueryClient();

    render(
      <QueryClientProvider client={queryClient}>
        <BookingForm onSubmit={onSubmit} />
      </QueryClientProvider>
    );

    // ملء النموذج
    fireEvent.change(screen.getByLabelText('نوع الخدمة'), {
      target: { value: 'night-guard' }
    });
    
    fireEvent.change(screen.getByLabelText('التاريخ'), {
      target: { value: '2024-12-15' }
    });

    // إرسال النموذج
    fireEvent.click(screen.getByText('تأكيد الحجز'));

    // التحقق
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalled();
    });
  });
});
\`\`\`

### 3. E2E Tests مع Playwright

\`\`\`typescript
import { test, expect } from '@playwright/test';

test('complete booking flow', async ({ page }) => {
  await page.goto('https://sarlabarsouf.shop');

  // تسجيل الدخول
  await page.click('text=دخول التطبيق');
  await page.fill('input[type="email"]', 'demo@sarlabarsouf.shop');
  await page.fill('input[type="password"]', '123456');
  await page.click('button:has-text("دخول")');

  // اختيار الخد��ة
  await page.click('text=حجز خدمة');
  await page.click('text=حراسة ليلية');

  // ملء النموذج
  await page.selectOption('select[name="duration"]', '8 ساعات');
  await page.fill('input[name="date"]', '2024-12-15');
  await page.fill('input[name="time"]', '22:00');
  await page.fill('textarea[name="address"]', 'حي النرجس، الرياض');

  // إرسال الحجز
  await page.click('button:has-text("تأكيد الحجز")');

  // التحقق من النجاح
  await expect(page.locator('text=تم الحجز بنجاح')).toBeVisible();
});
\`\`\`

## DevOps وCI/CD

في **[Hoska Dev](https://hoskadev.com)**، نستخدم GitHub Actions:

\`\`\`yaml
# .github/workflows/ci.yml
name: CI/CD Pipeline

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '20'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run linter
        run: npm run lint
      
      - name: Run type check
        run: npm run type-check
      
      - name: Run tests
        run: npm run test
      
      - name: Build
        run: npm run build

  deploy:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to Vercel
        run: vercel --prod
        env:
          VERCEL_TOKEN: \${{ secrets.VERCEL_TOKEN }}
\`\`\`

## الخلاصة والمستقبل

تطوير الويب الحديث مثير ومليء بالإمكانيات. في **[Hoska Dev](https://hoskadev.com)**، نواصل تعلم واستخدام أحدث التقنيات لتقديم أفضل الحلول لعملائنا.

### ما نتطلع إليه في 2024-2025:

1. **React Server Components** - استخدام أوسع
2. **Edge Computing** - مع Vercel Edge Functions
3. **Web Assembly** - للأداء العالي
4. **AI Integration** - دمج الذكاء الاصطناعي في التطبيقات

إذا كنت تبحث عن شريك تقني يستخدم أحدث التقنيات، تواصل معنا في **[Hoska Dev](https://hoskadev.com)**.

---

**عن Hoska Dev:**

Hoska Dev هي شركة متخصصة في تطوير التطبيقات والمواقع باستخدام أحدث التقنيات. نقدم استشارات تقنية، تطوير مخصص، وصيانة مستمرة. زر موقعنا على **[hoskadev.com](https://hoskadev.com)** للتعرف على خدماتنا.

**تابعنا:**
- الموقع: [hoskadev.com](https://hoskadev.com)
- البريد: hello@hoskadev.com
- LinkedIn: [Hoska Dev Company](https://linkedin.com/company/hoskadev)
- Twitter: [@HoskaDev](https://twitter.com/hoskadev)
- GitHub: [github.com/hoskadev](https://github.com/hoskadev)
- YouTube: [Hoska Dev Channel](https://youtube.com/@hoskadev)

**خدماتنا:**
- تطوير تطبيقات الويب والموبايل
- استشارات تقنية
- تصميم UI/UX
- DevOps وال Cloud Infrastructure
- تدريب الفرق التقنية

تواصل معنا اليوم لمناقشة مشروعك القادم! 🚀
    `
  }
];
