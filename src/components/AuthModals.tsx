import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { X, Eye, EyeOff, Mail, Lock, User, Phone as PhoneIcon, AlertCircle } from 'lucide-react';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'login' | 'register';
  onSwitch: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, type, onSwitch }) => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phone: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (type === 'register' && !formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])/.test(formData.password)) {
      newErrors.password = 'Password must contain uppercase, lowercase, and a number';
    }

    if (type === 'register' && !formData.phone) {
      newErrors.phone = 'Phone number is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    onClose();
    navigate('/dashboard');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handlePhoneChange = (value?: string) => {
    setFormData(prev => ({ ...prev, phone: value || '' }));
    if (errors.phone) {
      setErrors(prev => {
        const next = { ...prev };
        delete next.phone;
        return next;
      });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-primary/40 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white p-8 shadow-2xl"
          >
            <button
              onClick={onClose}
              className="absolute right-6 top-6 text-text-secondary transition-colors hover:text-primary"
            >
              <X size={24} />
            </button>

            <div className="mb-8 text-center">
              <h2 className="text-3xl font-bold text-primary">
                {type === 'login' ? 'Welcome Back' : 'Create Account'}
              </h2>
              <p className="mt-2 text-text-secondary">
                {type === 'login' 
                  ? 'Enter your credentials to access your account' 
                  : 'Join TimeTrack to start managing your schedule'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {type === 'register' && (
                <div className="space-y-2">
                  <label className="text-sm font-bold text-primary">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      className={`w-full rounded-xl border bg-slate-50 py-3 pl-12 pr-4 text-sm outline-none transition-all focus:ring-2 ${
                        errors.name ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:ring-accent/20'
                      }`}
                    />
                  </div>
                  {errors.name && (
                    <p className="flex items-center gap-1 text-xs font-medium text-red-500">
                      <AlertCircle size={12} /> {errors.name}
                    </p>
                  )}
                </div>
              )}

              <div className="space-y-2">
                <label className="text-sm font-bold text-primary">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="name@example.com"
                    className={`w-full rounded-xl border bg-slate-50 py-3 pl-12 pr-4 text-sm outline-none transition-all focus:ring-2 ${
                      errors.email ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:ring-accent/20'
                    }`}
                  />
                </div>
                {errors.email && (
                  <p className="flex items-center gap-1 text-xs font-medium text-red-500">
                    <AlertCircle size={12} /> {errors.email}
                  </p>
                )}
              </div>

              {type === 'register' && (
                <div className="space-y-2">
                  <label className="text-sm font-bold text-primary">Phone Number</label>
                  <div className="phone-input-container">
                    <PhoneInput
                      international
                      defaultCountry="US"
                      value={formData.phone}
                      onChange={handlePhoneChange}
                      className={`flex w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm outline-none transition-all focus-within:ring-2 ${
                        errors.phone ? 'border-red-500 focus-within:ring-red-200' : 'border-slate-200 focus-within:ring-accent/20'
                      }`}
                    />
                  </div>
                  {errors.phone && (
                    <p className="flex items-center gap-1 text-xs font-medium text-red-500">
                      <AlertCircle size={12} /> {errors.phone}
                    </p>
                  )}
                </div>
              )}

              <div className="space-y-2">
                <label className="text-sm font-bold text-primary">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="••••••••"
                    className={`w-full rounded-xl border bg-slate-50 py-3 pl-12 pr-12 text-sm outline-none transition-all focus:ring-2 ${
                      errors.password ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:ring-accent/20'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary hover:text-primary"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="flex items-center gap-1 text-xs font-medium text-red-500">
                    <AlertCircle size={12} /> {errors.password}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-accent py-4 text-sm font-bold text-white shadow-lg shadow-accent/20 transition-all hover:bg-accent/90 active:scale-[0.98] disabled:opacity-70"
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Processing...
                  </div>
                ) : (
                  type === 'login' ? 'Sign In' : 'Create Account'
                )}
              </button>
            </form>

            <div className="mt-8 text-center text-sm text-text-secondary">
              {type === 'login' ? (
                <p>
                  Don't have an account?{' '}
                  <button onClick={onSwitch} className="font-bold text-accent hover:underline">
                    Register Now
                  </button>
                </p>
              ) : (
                <p>
                  Already have an account?{' '}
                  <button onClick={onSwitch} className="font-bold text-accent hover:underline">
                    Sign In
                  </button>
                </p>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
