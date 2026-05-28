import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTaskContext } from '../../context/TaskContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Logo } from '../UI/Logo';

const Navbar = ({ onOpenModal }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const { filter, setFilter, tasks } = useTaskContext();

  const getCount = (status) => {
    if (status === 'all') return tasks.length;
    return tasks.filter(t => t.status === status).length;
  };

  const navItems = [
    { id: 'all', label: 'All Tasks' },
    { id: 'pending', label: 'Pending' },
    { id: 'in-progress', label: 'In Progress' },
    { id: 'completed', label: 'Completed' },
  ];

  return (
    <>
      <nav className="md:hidden bg-dark-bg border-b border-dark-border sticky top-0 z-40">
        <div className="px-4 py-3 flex items-center justify-between">
          <button 
            onClick={() => setIsOpen(true)} 
            className="text-text-secondary hover:text-white focus:outline-none transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
          
          <div className="flex items-center space-x-2">
            <Logo className="w-6 h-6" textClassName="text-xl font-bold gradient-text" />
          </div>
          
          <button 
            onClick={onOpenModal}
            className="w-8 h-8 flex items-center justify-center bg-gradient-1 rounded-full text-white shadow-glow-primary transform active:scale-95 transition-all"
          >
            +
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar Overlay & Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 md:hidden"
              onClick={() => setIsOpen(false)}
            />
            
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-64 bg-[#0d0d18] border-r border-dark-border z-50 flex flex-col md:hidden"
            >
              <div className="p-4 flex justify-between items-center border-b border-dark-border">
                <h1 className="text-xl font-bold gradient-text">Menu</h1>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-1 text-text-secondary hover:text-white rounded-md transition-colors bg-dark-surface"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-4 space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setFilter(item.id);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-3 rounded-xl transition-all duration-300 ${
                      filter === item.id 
                        ? 'bg-dark-surface2 text-white shadow-glow-left' 
                        : 'text-text-secondary hover:bg-dark-surface hover:text-white'
                    }`}
                  >
                    <span className="font-medium">{item.label}</span>
                    <span className={`text-xs px-2.5 py-1 rounded-full ${
                      filter === item.id ? 'bg-primary-DEFAULT text-white' : 'bg-dark-bg text-text-secondary'
                    }`}>
                      {getCount(item.id)}
                    </span>
                  </button>
                ))}
              </div>
              
              <div className="p-4 border-t border-dark-border">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-dark-surface border border-dark-border flex items-center justify-center text-lg font-bold text-primary-DEFAULT relative shadow-[0_0_15px_rgba(108,99,255,0.2)]">
                    <div className="absolute inset-0 rounded-full bg-primary-DEFAULT/20 animate-pulse-glow pointer-events-none"></div>
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{user?.name}</p>
                    <p className="text-xs text-text-secondary truncate">{user?.email}</p>
                  </div>
                </div>
                <button 
                  onClick={logout} 
                  className="w-full text-sm text-accent-danger bg-accent-danger/10 hover:bg-accent-danger/20 border border-transparent hover:border-accent-danger/30 px-4 py-2 rounded-xl transition-colors flex items-center justify-center space-x-2"
                >
                  <span>🚪</span>
                  <span>Logout</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
