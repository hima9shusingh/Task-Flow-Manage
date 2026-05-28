import { useAuth } from '../../context/AuthContext';
import { useTaskContext } from '../../context/TaskContext';
import { Logo } from '../UI/Logo';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const { filter, setFilter, tasks } = useTaskContext();

  const getCount = (status) => {
    if (status === 'all') return tasks.length;
    return tasks.filter(t => t.status === status).length;
  };

  const navItems = [
    { id: 'all', label: 'All Tasks', icon: '📋' },
    { id: 'pending', label: 'Pending', icon: '⏳' },
    { id: 'in-progress', label: 'In Progress', icon: '🔄' },
    { id: 'completed', label: 'Completed', icon: '✅' },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 bg-[#0d0d18] border-r border-dark-border min-h-screen relative overflow-hidden">
      {/* Noise Texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>
      
      <div className="p-6 relative z-10 flex items-center">
        <Logo />
      </div>
      
      <nav className="flex-1 px-4 space-y-2 mt-4 relative z-10">
        {navItems.map((item) => {
          const isActive = filter === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setFilter(item.id)}
              className={`group w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 relative overflow-hidden ${
                isActive 
                  ? 'bg-dark-surface2 text-white shadow-glow-left' 
                  : 'text-text-secondary hover:text-white'
              }`}
            >
              {/* Hover effect background */}
              <div className="absolute inset-0 bg-dark-surface2 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out z-0"></div>
              
              <div className="flex items-center space-x-3 relative z-10">
                <span className={isActive ? 'text-white' : 'opacity-70 group-hover:opacity-100 transition-opacity'}>{item.icon}</span>
                <span className="font-medium text-sm">{item.label}</span>
              </div>
              <span className={`text-xs px-2.5 py-1 rounded-full relative z-10 transition-colors ${
                isActive ? 'bg-primary-DEFAULT text-white' : 'bg-dark-surface text-text-secondary group-hover:bg-dark-border'
              }`}>
                {getCount(item.id)}
              </span>
            </button>
          )
        })}
      </nav>

      <div className="p-4 border-t border-dark-border relative z-10">
        <div className="flex items-center space-x-3 mb-4 px-2">
          <div className="w-10 h-10 rounded-full bg-dark-surface border border-dark-border flex items-center justify-center text-lg font-bold text-primary-DEFAULT relative shadow-[0_0_15px_rgba(108,99,255,0.2)]">
            {/* Pulse effect */}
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
          className="w-full flex items-center justify-center space-x-2 text-sm text-text-secondary hover:text-white hover:bg-accent-danger/20 hover:border-accent-danger/50 border border-transparent px-4 py-2.5 rounded-xl transition-all duration-300 group overflow-hidden relative"
        >
          <div className="absolute inset-0 bg-accent-danger/10 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300"></div>
          <span className="relative z-10 group-hover:-translate-x-1 transition-transform">🚪</span>
          <span className="relative z-10">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
