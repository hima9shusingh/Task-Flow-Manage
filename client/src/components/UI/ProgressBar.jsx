import { motion } from 'framer-motion';

const ProgressBar = ({ percentage, completed, total }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="glass-card rounded-xl p-6 mb-8 relative overflow-hidden"
    >
      <div className="flex justify-between items-end mb-3 relative z-10">
        <div>
          <h3 className="font-bold text-lg text-white">Task Progress</h3>
          <p className="text-sm text-text-secondary mt-1">
            {completed} of {total} tasks completed
          </p>
        </div>
        <div className="flex items-baseline space-x-1">
          <span className="text-3xl font-bold gradient-text">{Math.round(percentage)}</span>
          <span className="text-sm font-medium text-text-secondary">%</span>
        </div>
      </div>
      
      <div className="w-full bg-dark-bg/50 rounded-full h-3 relative z-10 overflow-hidden shadow-inner border border-white/5">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-1 relative overflow-hidden"
        >
          {/* Shimmer effect inside the bar */}
          <div className="absolute top-0 inset-x-0 h-full w-[200%] bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.4),transparent)] animate-shimmer"></div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ProgressBar;
