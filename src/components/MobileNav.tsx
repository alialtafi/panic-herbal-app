import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Home, 
  BookOpen, 
  TrendingUp, 
  User, 
  MessageCircle 
} from 'lucide-react';

const MobileNav: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { name: 'خانه', href: '/', icon: Home },
    { name: 'دوره', href: '/course', icon: BookOpen },
    { name: 'پیشرفت', href: '/progress', icon: TrendingUp },
    { name: 'پروفایل', href: '/profile', icon: User },
    { name: 'پشتیبانی', href: '/support', icon: MessageCircle },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200">
      <div className="flex justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.href;
          
          return (
            <Link
              key={item.name}
              to={item.href}
              className="flex flex-col items-center py-2 px-3 flex-1"
            >
              <motion.div
                whileTap={{ scale: 0.9 }}
                className={`p-2 rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-emerald-100 text-emerald-600' 
                    : 'text-gray-500 hover:text-emerald-600'
                }`}
              >
                <Icon size={20} />
              </motion.div>
              <span className={`text-xs mt-1 ${
                isActive ? 'text-emerald-600 font-medium' : 'text-gray-500'
              }`}>
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default MobileNav;
