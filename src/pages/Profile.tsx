import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  MapPin, 
  Edit, 
  Save, 
  Award,
  Clock,
  BookOpen,
  TrendingUp
} from 'lucide-react';

const Profile: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState({
    name: 'علی احمدی',
    email: 'ali.ahmadi@example.com',
    phone: '۰۹۱۲-۱۲۳-۴۵۶۷',
    birthDate: '۱۳۷۰/۰۳/۱۵',
    city: 'تهران',
    joinDate: '۱۴۰۲/۰۶/۰۱'
  });

  const stats = [
    { icon: BookOpen, label: 'درس‌های تکمیل شده', value: '۱۲', color: 'text-emerald-600' },
    { icon: Clock, label: 'ساعت مطالعه', value: '۲۴', color: 'text-blue-600' },
    { icon: TrendingUp, label: 'امتیاز کلی', value: '۸۵۰', color: 'text-purple-600' },
    { icon: Award, label: 'دستاوردها', value: '۸', color: 'text-orange-600' }
  ];

  const achievements = [
    { title: 'شروع کننده', description: 'تکمیل اولین درس', icon: '🎯' },
    { title: 'مطالعه‌گر', description: '۵ ساعت مطالعه', icon: '📚' },
    { title: 'پیگیر', description: '۷ روز متوالی', icon: '🔥' },
    { title: 'تکمیل‌کننده', description: '۱۰ درس', icon: '🏆' }
  ];

  const handleSave = () => {
    setIsEditing(false);
    // Here you would typically save to backend
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Profile Header */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">پروفایل کاربری</h1>
          <button
            onClick={() => isEditing ? handleSave() : setIsEditing(true)}
            className={`flex items-center space-x-2 space-x-reverse ${
              isEditing ? 'btn-primary' : 'btn-secondary'
            }`}
          >
            {isEditing ? <Save size={16} /> : <Edit size={16} />}
            <span>{isEditing ? 'ذخیره' : 'ویرایش'}</span>
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Avatar and Basic Info */}
          <div className="text-center md:text-right">
            <div className="w-32 h-32 mx-auto md:mx-0 mb-4 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center">
              <User size={48} className="text-white" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">{userData.name}</h2>
            <p className="text-gray-600">عضو از {userData.joinDate}</p>
          </div>

          {/* Personal Information */}
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">نام و نام خانوادگی</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={userData.name}
                    onChange={(e) => setUserData({...userData, name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                ) : (
                  <p className="text-gray-900">{userData.name}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">ایمیل</label>
                {isEditing ? (
                  <input
                    type="email"
                    value={userData.email}
                    onChange={(e) => setUserData({...userData, email: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                ) : (
                  <p className="text-gray-900">{userData.email}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">شماره موبایل</label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={userData.phone}
                    onChange={(e) => setUserData({...userData, phone: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                ) : (
                  <p className="text-gray-900">{userData.phone}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">تاریخ تولد</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={userData.birthDate}
                    onChange={(e) => setUserData({...userData, birthDate: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                ) : (
                  <p className="text-gray-900">{userData.birthDate}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">شهر</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={userData.city}
                    onChange={(e) => setUserData({...userData, city: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                ) : (
                  <p className="text-gray-900">{userData.city}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="card text-center"
          >
            <stat.icon className={`mx-auto mb-2 ${stat.color}`} size={32} />
            <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
            <div className="text-sm text-gray-600">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Achievements */}
      <div className="card">
        <h3 className="text-xl font-bold text-gray-900 mb-6">دستاوردها</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg"
            >
              <div className="text-3xl mb-2">{achievement.icon}</div>
              <h4 className="font-semibold text-gray-900 mb-1">{achievement.title}</h4>
              <p className="text-sm text-gray-600">{achievement.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h3 className="text-xl font-bold text-gray-900 mb-6">فعالیت‌های اخیر</h3>
        <div className="space-y-4">
          {[
            { action: 'درس "شناخت گیاهان آرامش‌بخش" را تکمیل کرد', time: '۲ ساعت پیش' },
            { action: 'آزمون بخش اول را با موفقیت گذراند', time: '۱ روز پیش' },
            { action: 'یادداشت جدیدی اضافه کرد', time: '۲ روز پیش' },
            { action: 'دوره را شروع کرد', time: '۱ هفته پیش' }
          ].map((activity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
            >
              <span className="text-gray-900">{activity.action}</span>
              <span className="text-sm text-gray-500">{activity.time}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
