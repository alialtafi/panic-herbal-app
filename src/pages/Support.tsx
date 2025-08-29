import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MessageCircle, 
  Phone, 
  Mail, 
  Send, 
  ChevronDown,
  ChevronUp,
  Clock,
  User,
  HelpCircle
} from 'lucide-react';

const Support: React.FC = () => {
  const [activeFAQ, setActiveFAQ] = useState<number | null>(null);
  const [message, setMessage] = useState('');

  const faqs = [
    {
      question: 'چگونه می‌توانم دوره را شروع کنم؟',
      answer: 'پس از خرید دوره، می‌توانید از طریق صفحه "دوره" شروع به یادگیری کنید. تمام محتوا به صورت آنلاین در دسترس است.'
    },
    {
      question: 'آیا امکان دانلود محتوا وجود دارد؟',
      answer: 'بله، تمام ویدیوها و فایل‌های PDF قابل دانلود هستند. می‌توانید از دکمه دانلود در کنار هر درس استفاده کنید.'
    },
    {
      question: 'چقدر زمان برای تکمیل دوره نیاز است؟',
      answer: 'دوره به طور متوسط ۱۲ ساعت محتوای آموزشی دارد. بسته به سرعت یادگیری شما، ۲ تا ۴ هفته زمان نیاز است.'
    },
    {
      question: 'آیا گواهی پایان دوره ارائه می‌شود؟',
      answer: 'بله، پس از تکمیل تمام دروس و آزمون‌ها، گواهی معتبر پایان دوره برای شما صادر می‌شود.'
    },
    {
      question: 'چگونه می‌توانم با مربی ارتباط برقرار کنم؟',
      answer: 'از طریق بخش "پشتیبانی" می‌توانید سوالات خود را مطرح کنید. همچنین گروه‌های تلگرامی و واتساپی برای ارتباط مستقیم وجود دارد.'
    }
  ];

  const contactMethods = [
    {
      icon: Phone,
      title: 'تماس تلفنی',
      description: 'شنبه تا چهارشنبه ۹ صبح تا ۶ عصر',
      contact: '۰۹۱۲-۱۲۳-۴۵۶۷',
      color: 'text-blue-600'
    },
    {
      icon: Mail,
      title: 'ایمیل',
      description: 'پاسخ در کمتر از ۲۴ ساعت',
      contact: 'info@panicherbal.com',
      color: 'text-emerald-600'
    },
    {
      icon: MessageCircle,
      title: 'چت آنلاین',
      description: 'پشتیبانی ۲۴/۷',
      contact: 'شروع چت',
      color: 'text-purple-600'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the message
    alert('پیام شما با موفقیت ارسال شد!');
    setMessage('');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">پشتیبانی و راهنمایی</h1>
        <p className="text-gray-600">ما اینجا هستیم تا به شما کمک کنیم</p>
      </div>

      {/* Contact Methods */}
      <div className="grid md:grid-cols-3 gap-6">
        {contactMethods.map((method, index) => {
          const Icon = method.icon;
          return (
            <motion.div
              key={method.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card text-center hover:shadow-lg transition-shadow cursor-pointer"
            >
              <Icon className={`mx-auto mb-4 ${method.color}`} size={40} />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{method.title}</h3>
              <p className="text-gray-600 mb-3">{method.description}</p>
              <div className="text-emerald-600 font-medium">{method.contact}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Quick Contact Form */}
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-6">ارسال پیام سریع</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">نام و نام خانوادگی</label>
              <input
                type="text"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                placeholder="نام خود را وارد کنید"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">ایمیل</label>
              <input
                type="email"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                placeholder="ایمیل خود را وارد کنید"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">موضوع</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent">
                <option>انتخاب کنید</option>
                <option>سوال در مورد دوره</option>
                <option>مشکل فنی</option>
                <option>پیشنهاد و انتقاد</option>
                <option>سایر</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">پیام</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                placeholder="پیام خود را بنویسید..."
              />
            </div>
            <button type="submit" className="btn-primary w-full">
              <Send className="ml-2" size={16} />
              ارسال پیام
            </button>
          </form>
        </div>

        {/* Live Chat */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-6">چت آنلاین</h2>
          <div className="bg-gray-50 rounded-lg p-4 h-80 flex flex-col">
            <div className="flex-1 space-y-4 overflow-y-auto">
              <div className="flex items-start space-x-3 space-x-reverse">
                <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                  <User size={16} className="text-emerald-600" />
                </div>
                <div className="bg-white p-3 rounded-lg shadow-sm max-w-xs">
                  <p className="text-sm text-gray-900">سلام، چطور می‌تونم کمکتون کنم؟</p>
                </div>
              </div>
              <div className="flex items-start space-x-3 space-x-reverse justify-end">
                <div className="bg-emerald-600 p-3 rounded-lg shadow-sm max-w-xs">
                  <p className="text-sm text-white">سلام، سوالی در مورد دوره دارم</p>
                </div>
                <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                  <User size={16} className="text-gray-600" />
                </div>
              </div>
            </div>
            <div className="border-t pt-4">
              <div className="flex space-x-2 space-x-reverse">
                <input
                  type="text"
                  placeholder="پیام خود را بنویسید..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
                <button className="btn-primary px-4">
                  <Send size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 mb-6">سوالات متداول</h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="border border-gray-200 rounded-lg"
            >
              <button
                onClick={() => setActiveFAQ(activeFAQ === index ? null : index)}
                className="w-full px-6 py-4 text-right flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center space-x-3 space-x-reverse">
                  <HelpCircle size={20} className="text-emerald-600" />
                  <span className="font-medium text-gray-900">{faq.question}</span>
                </div>
                {activeFAQ === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>
              {activeFAQ === index && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="px-6 pb-4 text-gray-600"
                >
                  {faq.answer}
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Support Hours */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 mb-6">ساعات پشتیبانی</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Clock className="ml-2" size={20} />
              ساعات کاری
            </h3>
            <div className="space-y-2 text-gray-600">
              <div className="flex justify-between">
                <span>شنبه تا چهارشنبه:</span>
                <span>۹:۰۰ - ۱۸:۰۰</span>
              </div>
              <div className="flex justify-between">
                <span>پنج‌شنبه:</span>
                <span>۹:۰۰ - ۱۴:۰۰</span>
              </div>
              <div className="flex justify-between">
                <span>جمعه:</span>
                <span>تعطیل</span>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">نکات مهم</h3>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start space-x-2 space-x-reverse">
                <span className="text-emerald-600">•</span>
                <span>پاسخ ایمیل در کمتر از ۲۴ ساعت</span>
              </li>
              <li className="flex items-start space-x-2 space-x-reverse">
                <span className="text-emerald-600">•</span>
                <span>چت آنلاین ۲۴/۷ در دسترس</span>
              </li>
              <li className="flex items-start space-x-2 space-x-reverse">
                <span className="text-emerald-600">•</span>
                <span>پشتیبانی فنی در ساعات کاری</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support;
