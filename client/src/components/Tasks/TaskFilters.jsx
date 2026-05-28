import { useTaskContext } from '../../context/TaskContext';
import { motion } from 'framer-motion';

const TaskFilters = () => {
  const { searchQuery, setSearchQuery } = useTaskContext();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="mb-6 flex flex-col sm:flex-row justify-between items-center gap-4"
    >
      <div className="relative w-full sm:max-w-md group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors group-focus-within:text-primary-DEFAULT text-text-secondary">
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          type="text"
          className="block w-full pl-11 pr-10 py-3 border border-dark-border rounded-full leading-5 bg-dark-surface placeholder-text-secondary text-white focus:outline-none focus:ring-1 focus:ring-primary-DEFAULT focus:border-primary-DEFAULT transition-all shadow-sm focus:shadow-glow-primary"
          placeholder="Search tasks..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <button 
            onClick={() => setSearchQuery('')}
            className="absolute inset-y-0 right-0 pr-4 flex items-center text-text-secondary hover:text-white transition-colors"
          >
            <svg className="h-4 w-4 bg-dark-surface2 rounded-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default TaskFilters;
