import { useState, useMemo, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTaskContext } from '../context/TaskContext';
import { format } from 'date-fns';
import { useSocket } from '../hooks/useSocket';

import Sidebar from './Layout/Sidebar';
import Navbar from './Layout/Navbar';
import StatsCard from './UI/StatsCard';
import ProgressBar from './UI/ProgressBar';
import EmptyState from './UI/EmptyState';
import TaskFilters from './Tasks/TaskFilters';
import TaskGrid from './Tasks/TaskGrid';
import TaskModal from './Tasks/TaskModal';
import ConfirmModal from './UI/ConfirmModal';
import Loader from './UI/Loader';

const Dashboard = () => {
  const { user } = useAuth();
  const { tasks, filteredTasks, loading, deleteTask } = useTaskContext();
  
  useSocket();

  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [greeting, setGreeting] = useState('');
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 18) setGreeting('Good afternoon');
    else setGreeting('Good evening');

    const timer = setInterval(() => setTime(new Date()), 60000); // update every minute
    return () => clearInterval(timer);
  }, []);

  const stats = useMemo(() => {
    const total = tasks.length;
    const pending = tasks.filter(t => t.status === 'pending').length;
    const inProgress = tasks.filter(t => t.status === 'in-progress').length;
    const completed = tasks.filter(t => t.status === 'completed').length;
    const progressPercentage = total === 0 ? 0 : (completed / total) * 100;

    return { total, pending, inProgress, completed, progressPercentage };
  }, [tasks]);

  const handleOpenCreateModal = () => {
    setEditingTask(null);
    setIsTaskModalOpen(true);
  };

  const handleOpenEditModal = (task) => {
    setEditingTask(task);
    setIsTaskModalOpen(true);
  };

  const handleOpenDeleteModal = (taskId) => {
    setTaskToDelete(taskId);
    setIsConfirmModalOpen(true);
  };

  const confirmDeleteTask = async () => {
    if (!taskToDelete) return;
    setIsDeleting(true);
    try {
      await deleteTask(taskToDelete);
      setIsConfirmModalOpen(false);
      setTaskToDelete(null);
    } catch (error) {
      // Error is handled in context
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="flex h-screen bg-dark-bg overflow-hidden text-text-primary">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden relative">
        {/* Subtle background glow for main area */}
        <div className="absolute top-0 right-0 w-full h-[300px] bg-gradient-1 opacity-5 blur-[150px] pointer-events-none z-0"></div>
        
        <Navbar onOpenModal={handleOpenCreateModal} />
        
        <main className="flex-1 overflow-x-hidden overflow-y-auto z-10 custom-scrollbar">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-6">
              <div>
                <h2 className="text-3xl font-bold text-white tracking-tight">
                  {greeting}, {user?.name?.split(' ')[0]} 👋
                </h2>
                <div className="flex items-center space-x-2 mt-2">
                  <span className="text-primary-DEFAULT">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </span>
                  <p className="text-text-secondary text-sm font-medium">
                    {format(time, 'EEEE, MMMM d')} • {format(time, 'h:mm a')}
                  </p>
                </div>
              </div>
              <button 
                onClick={handleOpenCreateModal}
                className="btn-primary space-x-2 shadow-glow-primary hover:scale-105"
              >
                <span>+</span>
                <span>New Task</span>
              </button>
            </div>

            {/* Stats section */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <StatsCard 
                label="Total Tasks" 
                count={stats.total} 
                color="primary" 
                icon="📋" 
                delay={0}
              />
              <StatsCard 
                label="Pending" 
                count={stats.pending} 
                color="warning" 
                icon="⏳" 
                delay={0.1}
              />
              <StatsCard 
                label="In Progress" 
                count={stats.inProgress} 
                color="info" 
                icon="🔄" 
                delay={0.2}
              />
              <StatsCard 
                label="Completed" 
                count={stats.completed} 
                color="success" 
                icon="✅" 
                delay={0.3}
              />
            </div>

            <ProgressBar percentage={stats.progressPercentage} completed={stats.completed} total={stats.total} />
            
            <TaskFilters />

            {/* Tasks section */}
            <div className="mt-6">
              {loading ? (
                <div className="h-64"><Loader /></div>
              ) : filteredTasks.length > 0 ? (
                <TaskGrid 
                  tasks={filteredTasks} 
                  onEdit={handleOpenEditModal} 
                  onDelete={handleOpenDeleteModal} 
                />
              ) : (
                <EmptyState onAction={handleOpenCreateModal} />
              )}
            </div>
          </div>
        </main>
      </div>

      <TaskModal 
        isOpen={isTaskModalOpen} 
        onClose={() => setIsTaskModalOpen(false)} 
        editTask={editingTask} 
      />

      <ConfirmModal
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
        onConfirm={confirmDeleteTask}
        title="Delete Task"
        message="Are you sure you want to delete this task? This action cannot be undone."
        isLoading={isDeleting}
      />
    </div>
  );
};

export default Dashboard;
