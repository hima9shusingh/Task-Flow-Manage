import { motion } from 'framer-motion';

const EmptyState = ({ onAction }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center p-16 text-center glass-card rounded-2xl border border-dashed border-dark-border relative overflow-hidden group"
    >
      {/* Decorative background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary-DEFAULT/5 rounded-full blur-[80px] pointer-events-none group-hover:bg-primary-DEFAULT/10 transition-colors duration-700"></div>

      <div className="relative z-10 flex flex-col items-center">
        {/* Animated illustration container */}
        <div className="relative w-32 h-32 mb-6">
          <motion.div 
            animate={{ y: [-10, 10, -10], rotate: [-5, 5, -5] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 flex items-center justify-center text-6xl drop-shadow-2xl z-10"
          >
            📋
          </motion.div>
          <motion.div 
            animate={{ y: [5, -15, 5], x: [10, 20, 10] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-2 right-2 text-3xl opacity-60 drop-shadow-lg"
          >
            ✨
          </motion.div>
          <motion.div 
            animate={{ y: [-5, 15, -5], x: [-10, -20, -10] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute bottom-2 left-2 text-3xl opacity-60 drop-shadow-lg"
          >
            ✅
          </motion.div>
        </div>
        
        <h3 className="text-2xl font-bold text-white mb-3">No tasks found</h3>
        <p className="text-text-secondary mb-8 max-w-sm text-center">
          You're all caught up! Get started by creating your first task to keep track of what you need to do.
        </p>
        
        <button onClick={onAction} className="btn-primary px-6 py-3 shadow-glow-primary hover:scale-105">
          <span className="flex items-center space-x-2">
            <span className="text-lg">+</span>
            <span>Create your first task</span>
          </span>
        </button>
      </div>
    </motion.div>
  );
};

export default EmptyState;
