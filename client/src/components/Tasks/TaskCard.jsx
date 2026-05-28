import { format, isPast, isToday } from 'date-fns';
import { useTaskContext } from '../../context/TaskContext';
import { motion, AnimatePresence } from 'framer-motion';

const TaskCard = ({ task, onEdit, onDelete, index }) => {
  const { changeStatus } = useTaskContext();

  const getPriorityStyles = (priority) => {
    switch (priority) {
      case 'high': return { bg: 'bg-accent-danger/20', text: 'text-accent-danger', border: 'border-accent-danger/30', dot: 'bg-accent-danger' };
      case 'medium': return { bg: 'bg-accent-warning/20', text: 'text-accent-warning', border: 'border-accent-warning/30', dot: 'bg-accent-warning' };
      case 'low': return { bg: 'bg-accent-success/20', text: 'text-accent-success', border: 'border-accent-success/30', dot: 'bg-accent-success' };
      default: return { bg: 'bg-dark-surface2', text: 'text-text-primary', border: 'border-dark-border', dot: 'bg-gray-400' };
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-accent-success';
      case 'in-progress': return 'bg-blue-500';
      case 'pending': return 'bg-accent-warning';
      default: return 'bg-gray-500';
    }
  };

  const formatDueDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    if (isPast(date) && !isToday(date) && task.status !== 'completed') {
      return <span className="text-accent-danger font-medium flex items-center space-x-1"><span>⚠️</span><span>Overdue</span></span>;
    }
    return <span className="text-text-secondary">{format(date, 'MMM d, yyyy')}</span>;
  };

  const priorityStyles = getPriorityStyles(task.priority);
  const isCompleted = task.status === 'completed';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, x: 50, transition: { duration: 0.2 } }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className={`glass-card rounded-xl p-5 group flex flex-col h-full relative overflow-hidden transition-all duration-300 hover:border-primary-DEFAULT/50 hover:shadow-glow-primary ${isCompleted ? 'opacity-60 grayscale-[30%]' : ''}`}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex flex-wrap gap-2">
          {/* Priority Badge */}
          <span className={`text-xs px-2.5 py-1 rounded-full border flex items-center space-x-1.5 font-medium ${priorityStyles.bg} ${priorityStyles.text} ${priorityStyles.border}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${priorityStyles.dot} animate-pulse-glow`}></span>
            <span>{task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}</span>
          </span>
          
          {/* Status Badge */}
          <span className="flex items-center space-x-1.5 text-xs text-text-primary bg-dark-surface2 px-2.5 py-1 rounded-full border border-dark-border">
            <span className={`w-2 h-2 rounded-full ${getStatusColor(task.status)} shadow-[0_0_8px_currentColor]`}></span>
            <span>{task.status.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}</span>
          </span>
        </div>
        
        <div className="opacity-0 group-hover:opacity-100 transition-opacity flex space-x-1 -mt-1 -mr-1">
          <button onClick={() => onEdit(task)} className="p-1.5 text-text-secondary hover:text-primary-DEFAULT rounded-lg hover:bg-dark-surface2 transition-colors">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          </button>
          <motion.button 
            whileHover={{ rotate: [-5, 5, -5, 5, 0], transition: { duration: 0.4 } }}
            onClick={() => onDelete(task._id)} 
            className="p-1.5 text-text-secondary hover:text-accent-danger rounded-lg hover:bg-accent-danger/10 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </motion.button>
        </div>
      </div>
      
      <div className="flex items-start justify-between">
        <h3 className={`font-bold text-lg mb-2 line-clamp-1 pr-2 ${isCompleted ? 'line-through text-text-secondary' : 'text-white'}`}>
          {task.title}
        </h3>
        {isCompleted && (
          <span className="text-accent-success text-xl mt-1 shadow-glow-success rounded-full flex shrink-0">✅</span>
        )}
      </div>
      
      <p className={`text-sm mb-4 line-clamp-2 flex-grow ${isCompleted ? 'text-text-secondary/50' : 'text-text-secondary'}`}>
        {task.description || 'No description provided.'}
      </p>
      
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-dark-border">
        <div className="text-sm flex items-center space-x-1.5">
          <span className="text-text-secondary">📅</span>
          {formatDueDate(task.dueDate) || <span className="text-text-secondary">No date</span>}
        </div>
        
        <div className="relative group/select">
          <select 
            className="text-sm border border-transparent bg-dark-surface hover:bg-dark-surface2 text-text-primary rounded-lg py-1 pl-2 pr-6 focus:ring-1 focus:ring-primary focus:border-primary cursor-pointer outline-none font-medium appearance-none transition-colors"
            value={task.status}
            onChange={(e) => changeStatus(task._id, e.target.value)}
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
          <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-text-secondary group-hover/select:text-white">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default TaskCard;
