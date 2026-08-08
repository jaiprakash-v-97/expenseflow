import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Input } from '../components/common/Input';
import { ErrorMessage } from '../components/common/ErrorMessage';
import { Receipt, Mail, Lock, ArrowRight, Loader2 } from 'lucide-react';
import { APP_NAME } from '../constants';
import { authService } from '../services/auth.service';
import { AxiosError } from 'axios';

const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Enter a valid email address'),
  password: z.string().min(1, 'Password is required').min(8, 'Password must be at least 8 characters'),
  rememberMe: z.boolean().optional(),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    }
  });

  useEffect(() => {
    // ALWAYS initialize password field as empty string
    setValue('password', '');

    // Check if Remember Me is enabled and remembered email exists
    const isRemembered = localStorage.getItem('expenseflow_remember_me') === 'true';
    const rememberedEmail = localStorage.getItem('expenseflow_remembered_email');

    if (isRemembered && rememberedEmail) {
      setValue('email', rememberedEmail);
      setValue('rememberMe', true);
    } else {
      setValue('email', '');
      setValue('rememberMe', false);
      localStorage.removeItem('expenseflow_remembered_email');
      localStorage.removeItem('expenseflow_remember_me');
    }

    // Explicitly purge any password from storage
    localStorage.removeItem('expenseflow_remembered_password');
    localStorage.removeItem('password');
    try {
      sessionStorage.removeItem('password');
    } catch (e) {}
  }, [setValue]);

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    setApiError(null);
    try {
      const response = await authService.login({
        email: data.email,
        password: data.password,
      });

      if (data.rememberMe) {
        localStorage.setItem('expenseflow_remembered_email', data.email);
        localStorage.setItem('expenseflow_remember_me', 'true');
      } else {
        localStorage.removeItem('expenseflow_remembered_email');
        localStorage.removeItem('expenseflow_remember_me');
      }

      // Ensure password is NEVER stored anywhere
      localStorage.removeItem('expenseflow_remembered_password');
      localStorage.removeItem('password');

      login(response.token, response.user);
      navigate('/dashboard');
    } catch (error) {
      if (error instanceof AxiosError) {
        setApiError(error.response?.data?.message || 'Failed to login. Please try again.');
      } else {
        setApiError('Network error. Unable to log in.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-hidden bg-[#F7FAF8] dark:bg-[#0F172A] bg-[radial-gradient(ellipse_100%_80%_at_50%_-20%,rgba(232,245,233,0.85),rgba(247,250,248,1))] dark:bg-none">
      {/* Background Decorative Element 1: Soft Glow Orbs */}
      <div 
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#81C784]/20 blur-3xl pointer-events-none animate-pulse-glow" 
        aria-hidden="true" 
      />
      <div 
        className="absolute -bottom-32 -right-32 w-[30rem] h-[30rem] rounded-full bg-[#60A5FA]/20 blur-3xl pointer-events-none animate-pulse-glow" 
        aria-hidden="true" 
      />

      {/* Background Decorative Element 2: Organic Botanical Illustrations */}
      {/* Top Left Organic Botanical Leaf */}
      <svg 
        className="absolute top-6 left-6 sm:top-12 sm:left-12 w-32 h-32 sm:w-44 sm:h-44 text-[#4CAF50]/20 pointer-events-none animate-float-slow"
        viewBox="0 0 200 200" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path 
          d="M30 170C30 170 50 110 110 90C170 70 170 30 170 30C170 30 110 50 90 110C70 170 30 170 30 170Z" 
          stroke="currentColor" 
          strokeWidth="3" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
        />
        <path 
          d="M30 170C60 140 100 100 170 30" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeDasharray="4 4" 
        />
        <path 
          d="M80 120C100 110 120 115 130 125" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
        />
        <path 
          d="M110 90C120 70 135 60 150 55" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
        />
      </svg>

      {/* Bottom Right Organic Growth / Sprout Motif */}
      <svg 
        className="absolute bottom-6 right-6 sm:bottom-12 sm:right-12 w-36 h-36 sm:w-48 sm:h-48 text-[#2563EB]/15 pointer-events-none animate-float-reverse"
        viewBox="0 0 200 200" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle cx="100" cy="100" r="70" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" />
        <path d="M100 170V80C100 80 120 50 160 50" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M100 110C100 110 70 90 50 100" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>

      {/* Background Decorative Element 3: Abstract Minimal Wave Lines */}
      <svg 
        className="absolute inset-0 w-full h-full pointer-events-none opacity-40 dark:opacity-10"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path 
          d="M-100 100 C 300 200, 600 0, 1200 150 C 1500 220, 1800 100, 2100 200" 
          fill="none" 
          stroke="#DCE7E2" 
          strokeWidth="2" 
        />
        <path 
          d="M-100 300 C 400 100, 800 400, 1400 200 C 1700 100, 1900 300, 2200 150" 
          fill="none" 
          stroke="#81C784" 
          strokeWidth="1.5" 
          strokeDasharray="8 8" 
          opacity="0.5" 
        />
      </svg>

      {/* Main Login Card */}
      <div className="relative z-10 w-full max-w-[520px] bg-white dark:bg-[#111827] rounded-[24px] shadow-[0_20px_50px_-10px_rgba(37,99,235,0.07),0_10px_30px_-5px_rgba(76,175,80,0.08)] dark:shadow-2xl border border-[#DCE7E2] dark:border-[#334155] p-6 sm:p-10 md:p-11 transition-all duration-300 hover:border-[#4CAF50]/30">
        
        {/* Header / Logo Section */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-[#E8F5E9] dark:bg-[#1E293B] border border-[#81C784]/40 dark:border-[#4CAF50]/30 flex items-center justify-center mb-5 shadow-sm text-[#4CAF50] transition-transform duration-300 hover:scale-105">
            <Receipt className="w-8 h-8 text-[#4CAF50]" />
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E293B] dark:text-[#F8FAFC] tracking-tight leading-tight mb-2">
            Welcome back to{' '}
            <span className="bg-gradient-to-r from-[#4CAF50] via-[#45a049] to-[#2563EB] bg-clip-text text-transparent">
              {APP_NAME}
            </span>
          </h1>

          <p className="text-[#64748B] dark:text-[#94A3B8] text-sm sm:text-base font-normal">
            Please enter your details to sign in
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" autoComplete="off">
          <ErrorMessage message={apiError} />

          {/* Email Field */}
          <div className="space-y-1.5">
            <Input
              label="Email"
              type="email"
              autoComplete="username"
              placeholder="name@company.com"
              leftIcon={<Mail className="w-5 h-5 text-[#4CAF50]" />}
              labelClassName="text-sm font-semibold text-[#1E293B] dark:text-[#F8FAFC] mb-1.5"
              className="h-[56px] rounded-[16px] bg-[#E8F5E9]/20 dark:bg-[#1E293B] border-[#DCE7E2] dark:border-[#334155] focus:border-[#4CAF50] focus:bg-white dark:focus:bg-[#1E293B] focus:ring-4 focus:ring-[#2563EB]/15 text-[#1E293B] dark:text-[#F8FAFC] text-base placeholder:text-[#64748B]/60 transition-all duration-200"
              {...register('email')}
              error={errors.email?.message}
            />
          </div>
          
          {/* Password Field */}
          <div className="space-y-1.5">
            <Input
              label="Password"
              type="password"
              autoComplete="new-password"
              placeholder="••••••••"
              leftIcon={<Lock className="w-5 h-5 text-[#4CAF50]" />}
              labelClassName="text-sm font-semibold text-[#1E293B] dark:text-[#F8FAFC] mb-1.5"
              className="h-[56px] rounded-[16px] bg-[#E8F5E9]/20 dark:bg-[#1E293B] border-[#DCE7E2] dark:border-[#334155] focus:border-[#4CAF50] focus:bg-white dark:focus:bg-[#1E293B] focus:ring-4 focus:ring-[#2563EB]/15 text-[#1E293B] dark:text-[#F8FAFC] text-base placeholder:text-[#64748B]/60 transition-all duration-200"
              {...register('password')}
              error={errors.password?.message}
            />
          </div>

          {/* Remember Me & Forgot Password Row */}
          <div className="flex items-center justify-between text-sm pt-1 pb-1">
            <label className="inline-flex items-center gap-2.5 cursor-pointer group text-[#1E293B] dark:text-[#94A3B8] font-medium select-none">
              <input 
                type="checkbox" 
                {...register('rememberMe')}
                className="w-4 h-4 rounded border-[#DCE7E2] dark:border-[#334155] text-[#4CAF50] bg-[#E8F5E9]/40 dark:bg-[#1E293B] focus:ring-2 focus:ring-[#4CAF50]/40 focus:ring-offset-0 transition-colors cursor-pointer accent-[#4CAF50]" 
              />
              <span className="group-hover:text-[#4CAF50] transition-colors">Remember me</span>
            </label>
            
            <Link 
              to="/forgot-password" 
              className="text-[#2563EB] dark:text-[#60A5FA] font-semibold text-sm hover:text-[#1D4ED8] dark:hover:text-[#93C5FD] transition-colors relative group py-0.5"
            >
              Forgot password?
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#2563EB] dark:bg-[#60A5FA] scale-x-0 group-hover:scale-x-100 transition-transform duration-250 origin-left" />
            </Link>
          </div>

          {/* Sign In Submit Button */}
          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full h-[56px] rounded-[16px] bg-gradient-to-r from-[#2563EB] to-[#3B82F6] hover:from-[#1D4ED8] hover:to-[#2563EB] text-white font-semibold text-base sm:text-lg shadow-[0_10px_20px_-5px_rgba(37,99,235,0.35)] hover:shadow-[0_14px_28px_-5px_rgba(37,99,235,0.45)] hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:pointer-events-none transition-all duration-250 ease-out flex items-center justify-center gap-2 mt-7 group"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Signing in...</span>
              </>
            ) : (
              <>
                <span>Sign In</span>
                <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
              </>
            )}
          </button>
        </form>

        {/* Footer Link */}
        <div className="mt-8 pt-6 border-t border-[#DCE7E2]/60 dark:border-[#334155]/60 text-center text-sm text-[#64748B] dark:text-[#94A3B8]">
          Don't have an account?{' '}
          <Link 
            to="/signup" 
            className="text-[#2563EB] dark:text-[#60A5FA] font-semibold hover:text-[#1D4ED8] dark:hover:text-[#93C5FD] hover:underline transition-colors"
          >
            Sign up
          </Link>
        </div>

      </div>
    </div>
  );
};
