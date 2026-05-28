import { motion } from 'framer-motion';
import { Logo } from '../UI/Logo';
import { CheckCircle2, BarChart3, LayoutDashboard } from 'lucide-react';

const BackgroundElements = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
    <div className="absolute top-[10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary-DEFAULT/15 blur-[120px] animate-float"></div>
    <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-accent-success/10 blur-[150px] animate-float" style={{ animationDelay: '2s' }}></div>
  </div>
);

const FloatingCard = ({ children, className, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay, ease: "easeOut" }}
    className={`absolute glass-card p-4 rounded-xl border border-white/10 shadow-2xl backdrop-blur-md ${className}`}
  >
    {children}
  </motion.div>
);

const AuthLayout = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen flex bg-[#030305] text-text-primary">
      {/* Left Branding Panel - Hidden on Mobile */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0a0a0f] to-[#12121a] border-r border-dark-border">
        <BackgroundElements />
        
        {/* Abstract UI Illustration */}
        <div className="absolute inset-0 z-10 flex items-center justify-center opacity-80 pointer-events-none">
          <div className="relative w-full max-w-lg h-96">
            <FloatingCard className="top-10 left-10 w-64" delay={0.2}>
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-primary-DEFAULT/20 flex items-center justify-center text-primary-DEFAULT">
                  <LayoutDashboard size={18} />
                </div>
                <div className="h-4 w-24 bg-white/10 rounded"></div>
              </div>
              <div className="space-y-2">
                <div className="h-2 w-full bg-white/5 rounded"></div>
                <div className="h-2 w-4/5 bg-white/5 rounded"></div>
              </div>
            </FloatingCard>

            <FloatingCard className="top-40 right-10 w-56 border-accent-success/20" delay={0.4}>
              <div className="flex items-center justify-between mb-2">
                <div className="h-3 w-16 bg-accent-success/30 rounded"></div>
                <CheckCircle2 size={16} className="text-accent-success" />
              </div>
              <div className="h-8 w-24 bg-white/10 rounded mt-3"></div>
            </FloatingCard>

            <FloatingCard className="bottom-10 left-20 w-72 border-primary-DEFAULT/20" delay={0.6}>
              <div className="flex items-center space-x-3 mb-4">
                <BarChart3 size={20} className="text-text-secondary" />
                <div className="h-3 w-32 bg-white/10 rounded"></div>
              </div>
              <div className="flex items-end space-x-2 h-16">
                <div className="w-1/4 bg-primary-DEFAULT/40 h-1/2 rounded-t"></div>
                <div className="w-1/4 bg-primary-DEFAULT/60 h-3/4 rounded-t"></div>
                <div className="w-1/4 bg-primary-DEFAULT/80 h-full rounded-t"></div>
                <div className="w-1/4 bg-primary-DEFAULT h-2/3 rounded-t"></div>
              </div>
            </FloatingCard>
          </div>
        </div>

        {/* Content */}
        <div className="relative z-20 p-12">
          <Logo className="w-10 h-10 p-2" textClassName="text-2xl font-bold text-white" />
        </div>
        
        <div className="relative z-20 p-12 mt-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h1 className="text-4xl lg:text-5xl font-heading font-bold text-white leading-tight mb-4">
              Accelerate your <br/>
              <span className="gradient-text">productivity</span> today.
            </h1>
            <p className="text-lg text-text-secondary max-w-md font-medium tracking-wide">
              Manage • Organize • Achieve
            </p>
          </motion.div>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-20 xl:px-32 relative bg-dark-bg">
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary-DEFAULT/5 via-transparent to-transparent pointer-events-none"></div>
        
        <div className="lg:hidden mb-10 flex justify-center w-full">
          <Logo className="w-10 h-10 p-2" textClassName="text-3xl font-bold gradient-text" />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto w-full max-w-md relative z-10"
        >
          <div className="mb-10 text-center lg:text-left">
            <h2 className="text-3xl font-bold text-white mb-2">{title}</h2>
            <p className="text-text-secondary">{subtitle}</p>
          </div>
          
          {children}
        </motion.div>
      </div>
    </div>
  );
};

export default AuthLayout;
