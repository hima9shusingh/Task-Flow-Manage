import TaskCard from './TaskCard';
import { AnimatePresence, motion } from 'framer-motion';

const TaskGrid = ({ tasks, onEdit, onDelete }) => {
  return (
    <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <AnimatePresence>
        {tasks.map((task, index) => (
          <TaskCard 
            key={task._id} 
            task={task}
            index={index}
            onEdit={onEdit} 
            onDelete={onDelete} 
          />
        ))}
      </AnimatePresence>
    </motion.div>
  );
};

export default TaskGrid;
