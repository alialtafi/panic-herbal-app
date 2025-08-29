import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Play, 
  Pause, 
  Volume2, 
  Maximize, 
  Download, 
  BookOpen,
  Clock,
  CheckCircle,
  Lock,
  FileText,
  Video
} from 'lucide-react';

const Course: React.FC = () => {
  const [currentLesson, setCurrentLesson] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const lessons = [
    {
      id: 1,
      title: 'مقدمه دوره و آشنایی با مفاهیم',
      duration: '۱۵:۳۰',
      type: 'video',
      completed: true,
      thumbnail: 'https://via.placeholder.com/300x200/10B981/FFFFFF?text=درس+۱'
    },
    {
      id: 2,
      title: 'شناخت گیاهان آرامش‌بخش',
      duration: '۲۲:۱۵',
      type: 'video',
      completed: true,
      thumbnail: 'https://via.placeholder.com/300x200/10B981/FFFFFF?text=درس+۲'
    },
    {
      id: 3,
      title: 'روش‌های تهیه دمنوش‌های گیاهی',
      duration: '۱۸:۴۵',
      type: 'video',
      completed: false,
      thumbnail: 'https://via.placeholder.com/300x200/6B7280/FFFFFF?text=درس+۳'
    },
    {
      id: 4,
      title: 'فایل PDF راهنمای کامل',
      duration: 'PDF',
      type: 'document',
      completed: false,
      thumbnail: 'https://via.placeholder.com/300x200/6B7280/FFFFFF?text=PDF'
    },
    {
      id: 5,
      title: 'آزمون ارزیابی بخش اول',
      duration: '۱۰:۰۰',
      type: 'quiz',
      completed: false,
      thumbnail: 'https://via.placeholder.com/300x200/6B7280/FFFFFF?text=آزمون'
    }
  ];

  const currentLessonData = lessons[currentLesson];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Video Player */}
        <div className="lg:col-span-2">
          <div className="card p-0 overflow-hidden">
            {/* Video Player */}
            <div className="relative bg-black aspect-video">
              <img 
                src={currentLessonData.thumbnail} 
                alt={currentLessonData.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="bg-white bg-opacity-90 rounded-full p-4 hover:bg-opacity-100 transition-all"
                >
                  {isPlaying ? <Pause size={32} /> : <Play size={32} />}
                </button>
              </div>
              
              {/* Video Controls */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                <div className="flex items-center justify-between text-white">
                  <div className="flex items-center space-x-4 space-x-reverse">
                    <button className="hover:bg-white hover:bg-opacity-20 p-2 rounded">
                      <Volume2 size={20} />
                    </button>
                    <span className="text-sm">۱۵:۳۰ / ۲۲:۱۵</span>
                  </div>
                  <button className="hover:bg-white hover:bg-opacity-20 p-2 rounded">
                    <Maximize size={20} />
                  </button>
                </div>
              </div>
            </div>

            {/* Lesson Info */}
            <div className="p-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-4">
                {currentLessonData.title}
              </h1>
              <div className="flex items-center space-x-4 space-x-reverse text-gray-600 mb-4">
                <div className="flex items-center">
                  <Clock size={16} className="ml-1" />
                  <span>{currentLessonData.duration}</span>
                </div>
                <div className="flex items-center">
                  {currentLessonData.type === 'video' && <Video size={16} className="ml-1" />}
                  {currentLessonData.type === 'document' && <FileText size={16} className="ml-1" />}
                  {currentLessonData.type === 'quiz' && <BookOpen size={16} className="ml-1" />}
                  <span className="capitalize">{currentLessonData.type}</span>
                </div>
              </div>
              
              <div className="flex space-x-4 space-x-reverse">
                <button className="btn-primary">
                  <Download className="ml-2" size={16} />
                  دانلود
                </button>
                <button className="btn-secondary">
                  <BookOpen className="ml-2" size={16} />
                  یادداشت
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Lessons List */}
        <div className="lg:col-span-1">
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-6">فهرست دروس</h2>
            <div className="space-y-3">
              {lessons.map((lesson, index) => (
                <motion.div
                  key={lesson.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setCurrentLesson(index)}
                  className={`p-4 rounded-lg cursor-pointer transition-all ${
                    currentLesson === index 
                      ? 'bg-emerald-50 border-2 border-emerald-200' 
                      : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center space-x-3 space-x-reverse">
                    <div className="flex-shrink-0">
                      {lesson.completed ? (
                        <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                          <CheckCircle size={16} className="text-emerald-600" />
                        </div>
                      ) : lesson.type === 'document' ? (
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <FileText size={16} className="text-blue-600" />
                        </div>
                      ) : lesson.type === 'quiz' ? (
                        <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                          <BookOpen size={16} className="text-purple-600" />
                        </div>
                      ) : (
                        <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                          <Video size={16} className="text-gray-600" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-gray-900 truncate">
                        {lesson.title}
                      </h3>
                      <div className="flex items-center space-x-2 space-x-reverse text-xs text-gray-500">
                        <span>{lesson.duration}</span>
                        {!lesson.completed && <Lock size={12} />}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Progress Card */}
          <div className="card mt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">پیشرفت دوره</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>پیشرفت کلی</span>
                  <span>۴۰٪</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-emerald-600 h-2 rounded-full" style={{ width: '40%' }}></div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-emerald-600">۲</div>
                  <div className="text-sm text-gray-600">درس تکمیل شده</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-600">۳</div>
                  <div className="text-sm text-gray-600">درس باقی‌مانده</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Course;
