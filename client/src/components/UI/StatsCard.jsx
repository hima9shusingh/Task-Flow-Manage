import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const StatsCard = ({ label, count, color, icon, delay = 0 }) => {
  const [displayCount, setDisplayCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1000; // 1 second animation
    const increment = count / (duration / 16); // 60fps

    if (count === 0) {
      setDisplayCount(0);
      return;
    }

    const timer = setInterval(() => {
      start += increment;
      if (start >= count) {
        setDisplayCount(count);
        clearInterval(timer);
      } else {
        setDisplayCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [count]);

  const borderColors = {
    primary: 'border-t-primary-DEFAULT shadow-[0_0_15px_rgba(108,99,255,0.1)]',
    warning: 'border-t-accent-warning shadow-[0_0_15px_rgba(255,209,102,0.1)]',
    info: 'border-t-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.1)]',
    success: 'border-t-accent-success shadow-[0_0_15px_rgba(0,212,170,0.1)]',
  };
  
  const iconColors = {
    primary: 'text-primary-DEFAULT bg-primary-DEFAULT/10',
    warning: 'text-accent-warning bg-accent-warning/10',
    info: 'text-blue-500 bg-blue-500/10',
    success: 'text-accent-success bg-accent-success/10',
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`glass-card rounded-xl p-5 border-t-[3px] flex items-center space-x-4 relative overflow-hidden group cursor-default ${borderColors[color] || borderColors.primary}`}
    >
      {/* Subtle hover glow background */}
      <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      <div className={`p-3 rounded-lg text-2xl relative z-10 ${iconColors[color] || iconColors.primary}`}>
        {icon}
      </div>
      <div className="relative z-10">
        <p className="text-sm font-medium text-text-secondary">{label}</p>
        <p className="text-3xl font-bold text-white mt-1">{displayCount}</p>
      </div>
    </motion.div>
  );
};

export default StatsCard;
