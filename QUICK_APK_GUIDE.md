# 🚀 راهنمای سریع ساخت APK (بدون Node.js)

## روش ۱: PWA Builder (توصیه شده)

### مرحله ۱: Deploy اپلیکیشن
1. فایل‌های پروژه را در GitHub آپلود کنید
2. به [Netlify](https://netlify.com) بروید
3. از GitHub import کنید
4. اپلیکیشن deploy می‌شود (مثل: `https://your-app.netlify.app`)

### مرحله ۲: ساخت APK
1. به [PWA Builder](https://www.pwabuilder.com) بروید
2. URL اپلیکیشن را وارد کنید
3. روی **Build My PWA** کلیک کنید
4. **Android Package** را انتخاب کنید
5. APK را دانلود کنید

---

## روش ۲: استفاده از Online Builders

### ۱. Appetize.io
- به [Appetize.io](https://appetize.io) بروید
- فایل‌های پروژه را آپلود کنید
- APK ساخته می‌شود

### ۲. PhoneGap Build
- به [PhoneGap Build](https://build.phonegap.com) بروید
- پروژه را آپلود کنید
- APK ساخته می‌شود

---

## روش ۳: استفاده از Docker (پیشرفته)

```bash
# Dockerfile برای ساخت APK
FROM node:16

WORKDIR /app
COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

# نصب Android SDK و ساخت APK
# (کد کامل در فایل جداگانه)
```

---

## 📱 تست APK

### روش ۱: نصب مستقیم
1. APK را روی موبایل کپی کنید
2. روی فایل کلیک کنید
3. **Install from Unknown Sources** را فعال کنید
4. نصب کنید

### روش ۲: ADB (اگر Android Studio دارید)
```bash
adb install app-debug.apk
```

### روش ۳: QR Code
1. APK را روی سرور آپلود کنید
2. QR Code بسازید
3. با موبایل اسکن کنید

---

## 🔧 تنظیمات APK

### نام اپلیکیشن
- در `manifest.json` تنظیم شده: "دوره گیاهی پانیک"

### آیکون
- فایل‌های `logo192.png` و `logo512.png` را جایگزین کنید

### رنگ‌ها
- رنگ اصلی: #10B981 (Emerald Green)
- رنگ پس‌زمینه: #ffffff (سفید)

---

## 🚨 نکات مهم

1. **HTTPS ضروری است** - PWA Builder فقط HTTPS را قبول می‌کند
2. **Manifest.json** باید کامل باشد
3. **Service Worker** باید کار کند
4. **آیکون‌ها** باید در سایزهای مختلف موجود باشند

---

## 📞 پشتیبانی

برای کمک بیشتر:
- **ایمیل**: info@panicherbal.com
- **تلفن**: ۰۹۱۲-۱۲۳-۴۵۶۷
