# راهنمای ساخت APK برای اپلیکیشن دوره گیاهی پانیک

## 🚀 روش ۱: استفاده از Capacitor (توصیه شده)

### مرحله ۱: نصب Node.js و Android Studio
1. **Node.js** (نسخه ۱۶ یا بالاتر) نصب کنید
2. **Android Studio** نصب کنید
3. **Android SDK** را در Android Studio نصب کنید

### مرحله ۲: نصب Dependencies
```bash
# نصب npm packages
npm install

# نصب Capacitor CLI
npm install -g @capacitor/cli
```

### مرحله ۳: اضافه کردن پلتفرم‌های موبایل
```bash
# اضافه کردن Android
npx cap add android

# اضافه کردن iOS (اختیاری)
npx cap add ios
```

### مرحله ۴: ساخت و Sync
```bash
# ساخت پروژه
npm run build

# کپی کردن فایل‌ها به پلتفرم‌های موبایل
npx cap copy

# Sync کردن تغییرات
npx cap sync
```

### مرحله ۵: باز کردن در Android Studio
```bash
npx cap open android
```

### مرحله ۶: ساخت APK
1. در Android Studio، روی **Build** کلیک کنید
2. **Build Bundle(s) / APK(s)** را انتخاب کنید
3. **Build APK(s)** را انتخاب کنید
4. APK در مسیر `android/app/build/outputs/apk/debug/` ساخته می‌شود

---

## 🚀 روش ۲: استفاده از PWA Builder (آنلاین)

### مرحله ۱: Deploy کردن اپلیکیشن
1. اپلیکیشن را روی یک سرور (مثل Netlify, Vercel) deploy کنید
2. یا از localhost استفاده کنید

### مرحله ۲: استفاده از PWA Builder
1. به [PWA Builder](https://www.pwabuilder.com) بروید
2. URL اپلیکیشن را وارد کنید
3. روی **Build My PWA** کلیک کنید
4. **Android Package** را انتخاب کنید
5. APK را دانلود کنید

---

## 🚀 روش ۳: استفاده از Bubblewrap (TWA)

### مرحله ۱: نصب Bubblewrap
```bash
npm install -g @bubblewrap/cli
```

### مرحله ۲: ساخت TWA
```bash
# ایجاد پروژه جدید
bubblewrap init --manifest https://your-domain.com/manifest.json

# ساخت APK
bubblewrap build
```

---

## 📱 تست روی موبایل

### روش ۱: USB Debugging
1. **Developer Options** را در موبایل فعال کنید
2. **USB Debugging** را فعال کنید
3. موبایل را به کامپیوتر وصل کنید
4. APK را نصب کنید

### روش ۲: ADB
```bash
# نصب APK از طریق ADB
adb install app-debug.apk
```

### روش ۳: QR Code
1. APK را روی یک سرور آپلود کنید
2. QR Code بسازید
3. با موبایل اسکن کنید

---

## 🔧 تنظیمات اضافی

### آیکون اپلیکیشن
فایل‌های آیکون را در مسیرهای زیر قرار دهید:
- `android/app/src/main/res/mipmap-hdpi/ic_launcher.png`
- `android/app/src/main/res/mipmap-mdpi/ic_launcher.png`
- `android/app/src/main/res/mipmap-xhdpi/ic_launcher.png`
- `android/app/src/main/res/mipmap-xxhdpi/ic_launcher.png`

### نام اپلیکیشن
در فایل `android/app/src/main/res/values/strings.xml`:
```xml
<resources>
    <string name="app_name">دوره گیاهی پانیک</string>
</resources>
```

---

## 🚨 مشکلات رایج

### مشکل ۱: خطای Gradle
```bash
# پاک کردن cache
cd android
./gradlew clean
```

### مشکل ۲: خطای SDK
- Android SDK را در Android Studio نصب کنید
- متغیرهای محیطی را تنظیم کنید

### مشکل ۳: خطای Permissions
- فایل `AndroidManifest.xml` را بررسی کنید
- Permissions مورد نیاز را اضافه کنید

---

## 📞 پشتیبانی

برای مشکلات بیشتر:
- **ایمیل**: info@panicherbal.com
- **تلفن**: ۰۹۱۲-۱۲۳-۴۵۶۷
