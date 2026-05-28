import React from 'react';
import { motion } from 'framer-motion';

export const Logo = ({ className = "w-6 h-6", textClassName = "text-xl font-bold gradient-text" }) => {
  return (
    <div className="flex items-center space-x-2 group">
      <motion.div 
        animate={{ 
          rotateY: [0, 360],
        }}
        transition={{ 
          duration: 3, 
          repeat: Infinity, 
          ease: "easeInOut",
          repeatDelay: 1
        }}
        className={`rounded-xl bg-gradient-1 flex items-center justify-center shadow-glow-primary text-white font-heading font-black tracking-tighter shrink-0 ${className}`}
        style={{ fontSize: 'calc(var(--size) * 0.45)', '--size': className.includes('w-10') ? '40px' : '24px' }}
      >
        <span className="leading-none mt-0.5">TM</span>
      </motion.div>
      <h1 className={textClassName}>TaskFlow</h1>
    </div>
  );
};
