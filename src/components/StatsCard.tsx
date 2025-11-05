import React from 'react';
import { motion } from 'framer-motion';

interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  positive: boolean;
  icon: string;
  index: number;
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, change, positive, icon, index }) => {
  return (
    <motion.div
      className="bg-white rounded-2xl shadow-lg shadow-blue-100/50 p-6 border border-slate-100 relative overflow-hidden group"
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ 
        y: -8, 
        boxShadow: '0 20px 40px rgba(59, 130, 246, 0.2)',
        transition: { duration: 0.3 }
      }}
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-indigo-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <motion.div
            className="p-3 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl group-hover:from-blue-200 group-hover:to-indigo-200 transition-all"
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-2xl">{icon}</span>
          </motion.div>
          <motion.div
            className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 ${
              positive 
                ? 'bg-green-100 text-green-700' 
                : 'bg-red-100 text-red-700'
            }`}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.1 + 0.3 }}
          >
            <span>{positive ? '?' : '?'}</span>
            <span>{change}</span>
          </motion.div>
        </div>
        
        <motion.h3 
          className="text-sm text-slate-600 font-medium mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: index * 0.1 + 0.2 }}
        >
          {title}
        </motion.h3>
        
        <motion.p 
          className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
        >
          {value}
        </motion.p>
      </div>

      {/* Decorative corner */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-400/10 to-indigo-400/10 rounded-bl-full transform translate-x-10 -translate-y-10 group-hover:scale-150 transition-transform duration-500"></div>
    </motion.div>
  );
};

export default StatsCard;
