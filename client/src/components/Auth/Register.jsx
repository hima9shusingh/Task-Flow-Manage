import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import AuthLayout from './AuthLayout';
import { Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      return toast.error('Passwords do not match');
    }
    if (formData.password.length < 6) {
      return toast.error('Password must be at least 6 characters');
    }
    
    setIsLoading(true);
    const success = await register(formData.name, formData.email, formData.password);
    setIsLoading(false);
    
    if (success) {
      navigate('/dashboard');
    }
  };

  return (
    <AuthLayout 
      title="Create an account" 
      subtitle="Join TaskFlow to manage your work efficiently"
    >
      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="space-y-5">
          <div className="floating-label-group">
            <input
              id="name"
              name="name"
              type="text"
              required
              className="input-field peer bg-[#0d0d18] focus:bg-[#12121a] border-[#2a2a38]"
              placeholder=" "
              value={formData.name}
              onChange={handleChange}
            />
            <label htmlFor="name" className="floating-label bg-[#0d0d18] peer-focus:bg-dark-bg px-1 -ml-1">
              Full Name
            </label>
          </div>
          
          <div className="floating-label-group">
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="input-field peer bg-[#0d0d18] focus:bg-[#12121a] border-[#2a2a38]"
              placeholder=" "
              value={formData.email}
              onChange={handleChange}
            />
            <label htmlFor="email" className="floating-label bg-[#0d0d18] peer-focus:bg-dark-bg px-1 -ml-1">
              Email address
            </label>
          </div>
          
          <div className="floating-label-group relative">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              required
              className="input-field peer bg-[#0d0d18] focus:bg-[#12121a] border-[#2a2a38] pr-12"
              placeholder=" "
              value={formData.password}
              onChange={handleChange}
            />
            <label htmlFor="password" className="floating-label bg-[#0d0d18] peer-focus:bg-dark-bg px-1 -ml-1">
              Password
            </label>
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary hover:text-white transition-colors focus:outline-none"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          
          <div className="floating-label-group relative">
            <input
              id="confirmPassword"
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              required
              className="input-field peer bg-[#0d0d18] focus:bg-[#12121a] border-[#2a2a38] pr-12"
              placeholder=" "
              value={formData.confirmPassword}
              onChange={handleChange}
            />
            <label htmlFor="confirmPassword" className="floating-label bg-[#0d0d18] peer-focus:bg-dark-bg px-1 -ml-1">
              Confirm Password
            </label>
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary hover:text-white transition-colors focus:outline-none"
            >
              {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full btn-primary group py-3 text-[15px]"
          >
            {isLoading ? (
              <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span>
            ) : (
              <span className="flex items-center space-x-2">
                <span>Create account</span>
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </span>
            )}
          </button>
        </div>
      </form>

      <div className="mt-8 text-center lg:text-left">
        <p className="text-sm text-text-secondary">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-white hover:text-primary-DEFAULT transition-colors">
            Sign in
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default Register;
