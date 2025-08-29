import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Play, 
  BookOpen, 
  TrendingUp, 
  MessageCircle, 
  Award, 
  Clock,
  Users,
  CheckCircle
} from 'lucide-react';

const Home: React.FC = () => {
  const features = [
    {
      icon: BookOpen,
      title: 'محتوای جامع',
      description: 'ویدیوهای آموزشی، فایل‌های PDF و منابع تکمیلی'
    },
    {
      icon: TrendingUp,
      title: 'پیگیری پیشرفت',
      description: 'نمودار پیشرفت و یادآوری‌های هوشمند'
    },
    {
      icon: MessageCircle,
      title: 'پشتیبانی ۲۴/۷',
      description: 'ارتباط مستقیم با مربی و گروه‌های پشتیبانی'
    },
    {
      icon: Award,
      title: 'گواهی پایان دوره',
      description: 'مدرک معتبر پس از اتمام موفق دوره'
    }
  ];

  const courseModules = [
    {
      title: 'مقدمه و آشنایی',
      duration: '۲ ساعت',
      lessons: 5,
      completed: true
    },
    {
      title: 'شناخت گیاهان دارویی',
      duration: '۴ ساعت',
      lessons: 8,
      completed: true
    },
    {
      title: 'روش‌های مصرف',
      duration: '۳ ساعت',
      lessons: 6,
      completed: false
    },
    {
      title: 'پیگیری و ارزیابی',
      duration: '۲ ساعت',
      lessons: 4,
      completed: false
    }
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            دوره گیاهی <span className="text-emerald-600">پانیک</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            راهنمای کامل درمان طبیعی اضطراب و پانیک با استفاده از گیاهان دارویی اثربخش
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/course" className="btn-primary text-lg px-8 py-4">
              <Play className="inline ml-2" size={20} />
              شروع دوره
            </Link>
            <button className="btn-secondary text-lg px-8 py-4">
              <MessageCircle className="inline ml-2" size={20} />
              مشاوره رایگان
            </button>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="bg-white rounded-2xl shadow-lg p-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <Users className="mx-auto mb-2 text-emerald-600" size={32} />
            <div className="text-2xl font-bold text-gray-900">۵۰۰+</div>
            <div className="text-gray-600">دانشجو</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Clock className="mx-auto mb-2 text-emerald-600" size={32} />
            <div className="text-2xl font-bold text-gray-900">۱۲ ساعت</div>
            <div className="text-gray-600">محتوای آموزشی</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Award className="mx-auto mb-2 text-emerald-600" size={32} />
            <div className="text-2xl font-bold text-gray-900">۹۵٪</div>
            <div className="text-gray-600">رضایت دانشجویان</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <CheckCircle className="mx-auto mb-2 text-emerald-600" size={32} />
            <div className="text-2xl font-bold text-gray-900">۲۳</div>
            <div className="text-gray-600">درس</div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section>
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          چرا این دوره؟
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card text-center"
            >
              <feature.icon className="mx-auto mb-4 text-emerald-600" size={40} />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Course Modules */}
      <section>
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          سرفصل‌های دوره
        </h2>
        <div className="space-y-4">
          {courseModules.map((module, index) => (
            <motion.div
              key={module.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card flex items-center justify-between"
            >
              <div className="flex items-center space-x-4 space-x-reverse">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  module.completed ? 'bg-emerald-100 text-emerald-600' : 'bg-gray-100 text-gray-400'
                }`}>
                  {module.completed ? (
                    <CheckCircle size={20} />
                  ) : (
                    <span className="font-bold">{index + 1}</span>
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{module.title}</h3>
                  <p className="text-sm text-gray-600">
                    {module.lessons} درس • {module.duration}
                  </p>
                </div>
              </div>
              <div className="text-sm text-gray-500">
                {module.completed ? 'تکمیل شده' : 'در انتظار'}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="gradient-bg rounded-2xl p-8 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-3xl font-bold mb-4">
            آماده شروع سفر درمانی خود هستید؟
          </h2>
          <p className="text-xl mb-8 opacity-90">
            همین امروز شروع کنید و اولین قدم را به سوی آرامش بردارید
          </p>
          <Link to="/course" className="bg-white text-emerald-600 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors">
            شروع دوره
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
