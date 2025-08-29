# دوره گیاهی پانیک - اپلیکیشن وب

یک اپلیکیشن مدرن و حرفه‌ای برای مدیریت و ارائه دوره‌های آموزشی گیاهی درمانی، با تمرکز بر درمان طبیعی اضطراب و پانیک.

## 🚀 ویژگی‌ها

### 📱 اپلیکیشن موبایل (PWA)
- **قابل نصب** روی موبایل و تبلت
- **عملکرد آفلاین** با Service Worker
- **Navigation موبایل** با Bottom Tab Bar
- **Push Notifications** (آینده)

### 📚 مدیریت محتوا
- **ویدیوهای آموزشی** با کیفیت بالا
- **فایل‌های PDF** قابل دانلود
- **آزمون‌های تعاملی** برای ارزیابی
- **یادداشت‌های شخصی** برای هر درس

### 📊 پیگیری پیشرفت
- **نمودار پیشرفت** تعاملی
- **آمار مطالعه** روزانه و هفتگی
- **اهداف شخصی** قابل تنظیم
- **دستاوردها و گیمیفیکیشن**

### 👥 پشتیبانی و ارتباط
- **چت آنلاین** ۲۴/۷
- **فرم تماس** سریع
- **سوالات متداول** (FAQ)
- **گروه‌های پشتیبانی** تلگرام/واتساپ

### 🎨 طراحی مدرن
- **UI/UX حرفه‌ای** با Tailwind CSS
- **انیمیشن‌های زیبا** با Framer Motion
- **Responsive Design** برای تمام دستگاه‌ها
- **فونت فارسی** Vazirmatn

## 🛠️ تکنولوژی‌ها

### Frontend
- **React 18** - کتابخانه اصلی UI
- **TypeScript** - Type Safety
- **Tailwind CSS** - Styling
- **Framer Motion** - انیمیشن‌ها
- **React Router** - Navigation
- **Lucide React** - آیکون‌ها

### Backend (آینده)
- **Node.js** + **Express**
- **PostgreSQL** یا **MongoDB**
- **JWT Authentication**
- **File Upload** برای ویدیوها

## 📦 نصب و راه‌اندازی

### پیش‌نیازها
- Node.js (نسخه ۱۶ یا بالاتر)
- npm یا yarn

### مراحل نصب

1. **کلون کردن پروژه**
```bash
git clone https://github.com/your-username/panic-herbal-app.git
cd panic-herbal-app
```

2. **نصب dependencies**
```bash
npm install
# یا
yarn install
```

3. **اجرای پروژه**
```bash
npm start
# یا
yarn start
```

4. **باز کردن در مرورگر**
```
http://localhost:3000
```

5. **نصب روی موبایل**
- در Chrome/Safari موبایل، روی "Add to Home Screen" کلیک کنید
- یا از منوی مرورگر گزینه "Install App" را انتخاب کنید

## 📁 ساختار پروژه

```
src/
├── components/          # کامپوننت‌های قابل استفاده مجدد
│   ├── Header.tsx      # هدر اصلی
│   └── Footer.tsx      # فوتر
├── pages/              # صفحات اصلی
│   ├── Home.tsx        # صفحه اصلی
│   ├── Course.tsx      # صفحه دوره
│   ├── Profile.tsx     # پروفایل کاربر
│   ├── Progress.tsx    # پیگیری پیشرفت
│   └── Support.tsx     # پشتیبانی
├── styles/             # فایل‌های CSS
├── utils/              # توابع کمکی
└── types/              # تعاریف TypeScript
```

## 🎯 امکانات آینده

### مرحله ۲
- [ ] **سیستم احراز هویت** کامل
- [ ] **پنل مدیریت** برای مربیان
- [ ] **سیستم پرداخت** آنلاین
- [ **Push Notifications**

### مرحله ۳
- [ ] **اپلیکیشن موبایل** (React Native)
- [ ] **هوش مصنوعی** برای توصیه‌های شخصی
- [ ] **گروه‌های مطالعه** آنلاین
- [ ] **سیستم ارجاع** (Referral)

## 🎨 طراحی و برندینگ

### رنگ‌بندی
- **اصلی**: Emerald Green (#10B981)
- **ثانویه**: Blue (#3B82F6)
- **خنثی**: Gray Scale

### فونت
- **اصلی**: Vazirmatn (فونت فارسی)
- **کمکی**: System UI

## 📱 Responsive Design

اپلیکیشن برای تمام دستگاه‌ها بهینه‌سازی شده:
- 📱 موبایل (320px+)
- 📱 تبلت (768px+)
- 💻 دسکتاپ (1024px+)
- 🖥️ دسکتاپ بزرگ (1280px+)

## 🔧 تنظیمات محیط

### متغیرهای محیطی
```env
REACT_APP_API_URL=http://localhost:3001
REACT_APP_STRIPE_PUBLIC_KEY=your_stripe_key
REACT_APP_GOOGLE_ANALYTICS_ID=your_ga_id
```

## 📈 بهینه‌سازی

- **Code Splitting** برای کاهش حجم bundle
- **Lazy Loading** برای تصاویر
- **Service Worker** برای کش کردن
- **SEO Optimization** با Meta Tags

## 🤝 مشارکت

ما از مشارکت شما استقبال می‌کنیم! لطفاً:

1. پروژه را Fork کنید
2. یک Branch جدید بسازید (`git checkout -b feature/amazing-feature`)
3. تغییرات را Commit کنید (`git commit -m 'Add amazing feature'`)
4. به Branch اصلی Push کنید (`git push origin feature/amazing-feature`)
5. یک Pull Request باز کنید

## 📄 لایسنس

این پروژه تحت لایسنس MIT منتشر شده است. برای اطلاعات بیشتر فایل `LICENSE` را مطالعه کنید.

## 📞 تماس

- **ایمیل**: info@panicherbal.com
- **تلفن**: ۰۹۱۲-۱۲۳-۴۵۶۷
- **وب‌سایت**: [www.panicherbal.com](https://www.panicherbal.com)

## 🙏 تشکر

از تمامی افرادی که در توسعه این پروژه مشارکت داشته‌اند، تشکر می‌کنیم.

---

**ساخته شده با ❤️ در ایران**
