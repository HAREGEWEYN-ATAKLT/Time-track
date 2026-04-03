import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Eye, 
  EyeOff, 
  Mail, 
  Lock, 
  User, 
  ArrowRight, 
  AlertCircle, 
  CheckCircle2,
  ShieldCheck
} from 'lucide-react';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import { Logo } from '../components/Logo';

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    }

    if (!formData.email) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone) {
      newErrors.phone = 'Phone number is required';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])/.test(formData.password)) {
      newErrors.password = 'Include uppercase, lowercase, and a number';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.agreeTerms) {
      newErrors.agreeTerms = 'You must agree to the terms';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate API registration
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    
    // Redirect to dashboard after success
    navigate('/dashboard');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? checked : value 
    }));
    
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
    <div className="min-h-screen bg-bg-main flex flex-col lg:flex-row">
      {/* Left Side - Visual/Info */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary p-12 flex-col justify-between text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full -mr-32 -mt-32 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full -ml-48 -mb-48 blur-3xl" />
        
        <Link to="/" className="flex items-center gap-3 z-10">
          <div className="bg-white rounded-xl p-1">
            <Logo />
          </div>
          <span className="text-2xl font-bold tracking-tight">TimeTrack</span>
        </Link>

        <div className="z-10 max-w-lg">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-extrabold leading-tight"
          >
            Start your journey to <span className="text-accent">peak productivity</span> today.
          </motion.h1>
          <p className="mt-6 text-xl text-white/80 leading-relaxed">
            Join thousands of students who have already transformed their academic life with TimeTrack.
          </p>
          
          <div className="mt-12 space-y-6">
            {[
              "Automated semester planning",
              "Visual progress tracking",
              "Smart focus reminders"
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex items-center gap-4"
              >
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-white">
                  <CheckCircle2 size={16} />
                </div>
                <span className="text-lg font-medium">{feature}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="z-10 flex items-center gap-3 text-white/60 text-sm">
          <ShieldCheck size={18} />
          <span>Your data is secure and encrypted</span>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden flex justify-center mb-8">
            <Link to="/" className="flex items-center gap-3">
              <Logo />
              <span className="text-2xl font-bold tracking-tight text-primary">TimeTrack</span>
            </Link>
          </div>

          <div className="mb-10">
            <h2 className="text-3xl font-extrabold text-primary">Create Account</h2>
            <p className="mt-2 text-text-secondary">
              Already have an account?{' '}
              <Link to="/" className="text-accent font-bold hover:underline">Sign In</Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-primary">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                  className={`w-full rounded-xl border bg-white py-3.5 pl-12 pr-4 text-sm outline-none transition-all focus:ring-2 ${
                    errors.name ? 'border-red-500 focus:ring-red-100' : 'border-slate-200 focus:ring-accent/10'
                  }`}
                />
              </div>
              {errors.name && (
                <p className="flex items-center gap-1 text-xs font-medium text-red-500">
                  <AlertCircle size={12} /> {errors.name}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-primary">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="name@university.edu"
                  className={`w-full rounded-xl border bg-white py-3.5 pl-12 pr-4 text-sm outline-none transition-all focus:ring-2 ${
                    errors.email ? 'border-red-500 focus:ring-red-100' : 'border-slate-200 focus:ring-accent/10'
                  }`}
                />
              </div>
              {errors.email && (
                <p className="flex items-center gap-1 text-xs font-medium text-red-500">
                  <AlertCircle size={12} /> {errors.email}
                </p>
              )}
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-primary">Phone Number</label>
              <div className="phone-input-container">
                <PhoneInput
                  international
                  defaultCountry="US"
                  value={formData.phone}
                  onChange={handlePhoneChange}
                  className={`flex w-full rounded-xl border bg-white px-4 py-3.5 text-sm outline-none transition-all focus-within:ring-2 ${
                    errors.phone ? 'border-red-500 focus-within:ring-red-100' : 'border-slate-200 focus-within:ring-accent/10'
                  }`}
                />
              </div>
              {errors.phone && (
                <p className="flex items-center gap-1 text-xs font-medium text-red-500">
                  <AlertCircle size={12} /> {errors.phone}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-primary">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Create a strong password"
                  className={`w-full rounded-xl border bg-white py-3.5 pl-12 pr-12 text-sm outline-none transition-all focus:ring-2 ${
                    errors.password ? 'border-red-500 focus:ring-red-100' : 'border-slate-200 focus:ring-accent/10'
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

            {/* Confirm Password */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-primary">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  placeholder="Repeat your password"
                  className={`w-full rounded-xl border bg-white py-3.5 pl-12 pr-4 text-sm outline-none transition-all focus:ring-2 ${
                    errors.confirmPassword ? 'border-red-500 focus:ring-red-100' : 'border-slate-200 focus:ring-accent/10'
                  }`}
                />
              </div>
              {errors.confirmPassword && (
                <p className="flex items-center gap-1 text-xs font-medium text-red-500">
                  <AlertCircle size={12} /> {errors.confirmPassword}
                </p>
              )}
            </div>

            {/* Terms */}
            <div className="flex items-start gap-3 py-2">
              <input
                type="checkbox"
                name="agreeTerms"
                id="agreeTerms"
                checked={formData.agreeTerms}
                onChange={handleInputChange}
                className="mt-1 h-4 w-4 rounded border-slate-300 text-accent focus:ring-accent"
              />
              <label htmlFor="agreeTerms" className="text-sm text-text-secondary">
                I agree to the <button type="button" className="text-primary font-bold hover:underline">Terms of Service</button> and <button type="button" className="text-primary font-bold hover:underline">Privacy Policy</button>.
              </label>
            </div>
            {errors.agreeTerms && (
              <p className="flex items-center gap-1 text-xs font-medium text-red-500">
                <AlertCircle size={12} /> {errors.agreeTerms}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="group w-full rounded-xl bg-accent py-4 text-base font-bold text-white shadow-lg shadow-accent/20 transition-all hover:bg-accent/90 active:scale-[0.98] disabled:opacity-70 flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Creating Account...
                </>
              ) : (
                <>
                  Create Account
                  <ArrowRight className="transition-transform group-hover:translate-x-1" size={20} />
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};
