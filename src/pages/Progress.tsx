import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Calendar, 
  Clock, 
  Target, 
  Award,
  CheckCircle,
  Play,
  BookOpen
} from 'lucide-react';

const Progress: React.FC = () => {
  const weeklyData = [
    { day: 'شنبه', hours: 2, lessons: 3 },
    { day: 'یکشنبه', hours: 1.5, lessons: 2 },
    { day: 'دوشنبه', hours: 3, lessons: 4 },
    { day: 'سه‌شنبه', hours: 2.5, lessons: 3 },
    { day: 'چهارشنبه', hours: 1, lessons: 1 },
    { day: 'پنج‌شنبه', hours: 0, lessons: 0 },
    { day: 'جمعه', hours: 2, lessons: 2 }
  ];

  const monthlyGoals = [
    { title: 'ساعت مطالعه', target: 40, current: 32, icon: Clock },
    { title: 'درس‌های تکمیل شده', target: 20, current: 16, icon: BookOpen },
    { title: 'آزمون‌های موفق', target: 5, current: 3, icon: Award },
    { title: 'یادداشت‌های نوشته', target: 15, current: 12, icon: Play }
  ];

  const recentAchievements = [
    { title: 'مطالعه‌گر هفته', description: 'بیشترین ساعت مطالعه در هفته', date: 'امروز' },
    { title: 'پیگیر', description: '۷ روز متوالی مطالعه', date: 'دیروز' },
    { title: 'تکمیل‌کننده', description: '۱۰ درس تکمیل شده', date: '۳ روز پیش' }
  ];

  const getProgressPercentage = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100);
  };

  const getMaxValue = (data: any[], key: string) => {
    return Math.max(...data.map(item => item[key]));
  };

  const maxHours = getMaxValue(weeklyData, 'hours');
  const maxLessons = getMaxValue(weeklyData, 'lessons');

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">پیگیری پیشرفت</h1>
        <p className="text-gray-600">نگاهی به عملکرد و پیشرفت شما در دوره</p>
      </div>

      {/* Overall Progress */}
      <div className="grid md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card text-center"
        >
          <TrendingUp className="mx-auto mb-4 text-emerald-600" size={40} />
          <div className="text-3xl font-bold text-gray-900 mb-2">۴۰٪</div>
          <div className="text-gray-600">پیشرفت کلی دوره</div>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
            <div className="bg-emerald-600 h-2 rounded-full" style={{ width: '40%' }}></div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card text-center"
        >
          <Clock className="mx-auto mb-4 text-blue-600" size={40} />
          <div className="text-3xl font-bold text-gray-900 mb-2">۲۴</div>
          <div className="text-gray-600">ساعت مطالعه</div>
          <div className="text-sm text-emerald-600 mt-2">+۱۲٪ نسبت به هفته قبل</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card text-center"
        >
          <Target className="mx-auto mb-4 text-purple-600" size={40} />
          <div className="text-3xl font-bold text-gray-900 mb-2">۱۲</div>
          <div className="text-gray-600">درس تکمیل شده</div>
          <div className="text-sm text-emerald-600 mt-2">۲ درس باقی‌مانده</div>
        </motion.div>
      </div>

      {/* Weekly Activity Chart */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 mb-6">فعالیت هفتگی</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {/* Hours Chart */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Clock className="ml-2" size={20} />
              ساعت مطالعه
            </h3>
            <div className="space-y-3">
              {weeklyData.map((day, index) => (
                <div key={day.day} className="flex items-center space-x-3 space-x-reverse">
                  <div className="w-16 text-sm text-gray-600">{day.day}</div>
                  <div className="flex-1 bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-blue-600 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${(day.hours / maxHours) * 100}%` }}
                    ></div>
                  </div>
                  <div className="w-12 text-sm text-gray-900 text-left">{day.hours}h</div>
                </div>
              ))}
            </div>
          </div>

          {/* Lessons Chart */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <BookOpen className="ml-2" size={20} />
              درس‌های تکمیل شده
            </h3>
            <div className="space-y-3">
              {weeklyData.map((day, index) => (
                <div key={day.day} className="flex items-center space-x-3 space-x-reverse">
                  <div className="w-16 text-sm text-gray-600">{day.day}</div>
                  <div className="flex-1 bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-emerald-600 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${(day.lessons / maxLessons) * 100}%` }}
                    ></div>
                  </div>
                  <div className="w-12 text-sm text-gray-900 text-left">{day.lessons}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Monthly Goals */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 mb-6">اهداف ماهانه</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {monthlyGoals.map((goal, index) => {
            const percentage = getProgressPercentage(goal.current, goal.target);
            const Icon = goal.icon;
            
            return (
              <motion.div
                key={goal.title}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <Icon className="mx-auto mb-3 text-emerald-600" size={32} />
                <h3 className="font-semibold text-gray-900 mb-2">{goal.title}</h3>
                <div className="text-2xl font-bold text-gray-900 mb-2">
                  {goal.current}/{goal.target}
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-emerald-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
                <div className="text-sm text-gray-600 mt-2">{Math.round(percentage)}٪</div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Recent Achievements */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 mb-6">دستاوردهای اخیر</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {recentAchievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg text-center"
            >
              <Award className="mx-auto mb-3 text-emerald-600" size={32} />
              <h3 className="font-semibold text-gray-900 mb-1">{achievement.title}</h3>
              <p className="text-sm text-gray-600 mb-2">{achievement.description}</p>
              <span className="text-xs text-emerald-600">{achievement.date}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Study Streak */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 mb-6">رکورد مطالعه</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-emerald-600 mb-2">۷</div>
            <div className="text-gray-600">روز متوالی مطالعه</div>
            <div className="text-sm text-emerald-600 mt-2">رکورد شخصی شما!</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">۳.۲</div>
            <div className="text-gray-600">میانگین ساعت مطالعه روزانه</div>
            <div className="text-sm text-blue-600 mt-2">هدف: ۲ ساعت</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Progress;
