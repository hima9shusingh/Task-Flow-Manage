import { motion } from 'framer-motion';

const Loader = () => {
  return (
    <div className="flex justify-center items-center h-full w-full">
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="h-10 w-10 border-4 border-dark-border border-t-primary-DEFAULT rounded-full"
      ></motion.div>
    </div>
  );
};

export default Loader;
