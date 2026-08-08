import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useNavigate, Link } from 'react-router-dom';
import { Input } from '../components/common/Input';
import { ErrorMessage } from '../components/common/ErrorMessage';
import { useToast } from '../hooks/useToast';
import { useAuth } from '../contexts/AuthContext';
import { Receipt, User, Mail, Lock, ArrowRight, Loader2 } from 'lucide-react';
import { APP_NAME } from '../constants';
import { authService } from '../services/auth.service';
import { AxiosError } from 'axios';

const signupSchema = z.object({
  name: z.string().min(1, 'Name is required').min(3, 'Name must be at least 3 characters'),
  email: z.string().min(1, 'Email is required').email('Enter a valid email address'),
  password: z.string().min(1, 'Password is required').min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string().min(1, 'Confirm password is required'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type SignupFormValues = z.infer<typeof signupSchema>;

export const Signup: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { success } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignupFormValues) => {
    setIsLoading(true);
    setApiError(null);
    try {
      const response = await authService.register({
        name: data.name,
        email: data.email,
        password: data.password,
      });

      if (response.token && response.user) {
        login(response.token, response.user);
        success('Account created successfully!');
        navigate('/dashboard');
      } else {
        navigate('/login', { state: { message: 'Registration successful! Please login.' }});
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        setApiError(error.response?.data?.message || 'Failed to register. Please try again.');
      } else {
        setApiError('Network error. Unable to create account.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-hidden bg-[#F8FFFC] dark:bg-[#0F172A] bg-[radial-gradient(ellipse_100%_80%_at_50%_-20%,rgba(217,245,230,0.75),rgba(248,255,252,1))] dark:bg-none">
      {/* Background Decorative Element 1: Soft Radial Glow Orbs */}
      <div 
        className="absolute -top-36 -left-36 w-96 h-96 rounded-full bg-[#22C55E]/15 blur-3xl pointer-events-none animate-pulse-glow" 
        aria-hidden="true" 
      />
      <div 
        className="absolute -bottom-36 -right-36 w-[30rem] h-[30rem] rounded-full bg-[#0EA5E9]/15 blur-3xl pointer-events-none animate-pulse-glow" 
        aria-hidden="true" 
      />

      {/* Floating Decorative Circles & Finance Theme Vectors */}
      <div className="absolute top-12 left-12 w-20 h-20 rounded-full border border-[#22C55E]/20 pointer-events-none animate-float-slow opacity-60" />
      <div className="absolute bottom-16 left-24 w-12 h-12 rounded-full bg-[#0EA5E9]/10 pointer-events-none animate-float-reverse" />
      <div className="absolute top-24 right-16 w-16 h-16 rounded-full bg-[#22C55E]/10 pointer-events-none animate-float-slow" />

      {/* Abstract Finance-themed SVG Motifs */}
      <svg 
        className="absolute top-8 right-12 w-32 h-32 text-[#22C55E]/20 pointer-events-none animate-float-slow"
        viewBox="0 0 200 200" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6" />
        <path d="M60 140L100 90L130 110L160 60" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      <svg 
        className="absolute bottom-12 left-8 w-40 h-40 text-[#0EA5E9]/15 pointer-events-none animate-float-reverse"
        viewBox="0 0 200 200" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M40 100C40 60 70 40 100 40C135 40 160 70 160 100C160 140 120 160 100 160C70 160 40 135 40 100Z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="100" cy="100" r="30" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
      </svg>

      {/* Main Glassmorphism Signup Card */}
      <div className="relative z-10 w-full max-w-[520px] backdrop-blur-xl bg-white/85 dark:bg-[#111827]/85 rounded-[28px] shadow-[0_20px_60px_rgba(34,197,94,0.08)] dark:shadow-2xl border border-[#D9F5E6] dark:border-[#1E293B] p-6 sm:p-10 md:p-11 transition-all duration-300 hover:border-[#22C55E]/40">
        
        {/* Header / Logo Section */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#22C55E]/20 to-[#0EA5E9]/20 border border-[#22C55E]/30 flex items-center justify-center mb-5 shadow-[0_0_20px_rgba(34,197,94,0.25)] text-[#22C55E] transition-transform duration-300 hover:scale-105">
            <Receipt className="w-8 h-8 text-[#22C55E]" />
          </div>

          <h1 className="text-3xl sm:text-[36px] font-bold text-[#0F172A] dark:text-[#F8FAFC] tracking-tight leading-tight mb-2">
            Create Your Account
          </h1>

          <p className="text-[#64748B] dark:text-[#94A3B8] text-base font-normal">
            Join {APP_NAME} and take control of your finances.
          </p>
        </div>

        {/* Signup Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <ErrorMessage message={apiError} />

          {/* Full Name Input */}
          <div className="space-y-1 transition-transform duration-200 focus-within:scale-[1.005]">
            <Input
              label="Full Name"
              type="text"
              placeholder="Alex Morgan"
              leftIcon={<User className="w-5 h-5 text-[#22C55E]" />}
              labelClassName="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC] mb-1.5"
              className="h-[58px] rounded-[16px] bg-white dark:bg-[#1E293B] border-[#D9F5E6] dark:border-[#334155] focus:border-[#22C55E] focus:ring-4 focus:ring-[#22C55E]/15 shadow-[0_0_0_0_transparent] focus:shadow-[0_0_0_4px_rgba(34,197,94,0.15)] text-[#0F172A] dark:text-[#F8FAFC] text-base placeholder:text-[#64748B]/60 transition-all duration-200"
              {...register('name')}
              error={errors.name?.message}
            />
          </div>

          {/* Email Input */}
          <div className="space-y-1 transition-transform duration-200 focus-within:scale-[1.005]">
            <Input
              label="Email Address"
              type="email"
              autoComplete="username"
              placeholder="alex@example.com"
              leftIcon={<Mail className="w-5 h-5 text-[#22C55E]" />}
              labelClassName="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC] mb-1.5"
              className="h-[58px] rounded-[16px] bg-white dark:bg-[#1E293B] border-[#D9F5E6] dark:border-[#334155] focus:border-[#22C55E] focus:ring-4 focus:ring-[#22C55E]/15 shadow-[0_0_0_0_transparent] focus:shadow-[0_0_0_4px_rgba(34,197,94,0.15)] text-[#0F172A] dark:text-[#F8FAFC] text-base placeholder:text-[#64748B]/60 transition-all duration-200"
              {...register('email')}
              error={errors.email?.message}
            />
          </div>

          {/* Password Input */}
          <div className="space-y-1 transition-transform duration-200 focus-within:scale-[1.005]">
            <Input
              label="Password"
              type="password"
              autoComplete="new-password"
              placeholder="Create a strong password"
              leftIcon={<Lock className="w-5 h-5 text-[#22C55E]" />}
              labelClassName="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC] mb-1.5"
              className="h-[58px] rounded-[16px] bg-white dark:bg-[#1E293B] border-[#D9F5E6] dark:border-[#334155] focus:border-[#22C55E] focus:ring-4 focus:ring-[#22C55E]/15 shadow-[0_0_0_0_transparent] focus:shadow-[0_0_0_4px_rgba(34,197,94,0.15)] text-[#0F172A] dark:text-[#F8FAFC] text-base placeholder:text-[#64748B]/60 transition-all duration-200"
              {...register('password')}
              error={errors.password?.message}
            />
          </div>

          {/* Confirm Password Input */}
          <div className="space-y-1 transition-transform duration-200 focus-within:scale-[1.005]">
            <Input
              label="Confirm Password"
              type="password"
              autoComplete="new-password"
              placeholder="Confirm your password"
              leftIcon={<Lock className="w-5 h-5 text-[#22C55E]" />}
              labelClassName="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC] mb-1.5"
              className="h-[58px] rounded-[16px] bg-white dark:bg-[#1E293B] border-[#D9F5E6] dark:border-[#334155] focus:border-[#22C55E] focus:ring-4 focus:ring-[#22C55E]/15 shadow-[0_0_0_0_transparent] focus:shadow-[0_0_0_4px_rgba(34,197,94,0.15)] text-[#0F172A] dark:text-[#F8FAFC] text-base placeholder:text-[#64748B]/60 transition-all duration-200"
              {...register('confirmPassword')}
              error={errors.confirmPassword?.message}
            />
          </div>

          {/* Create Account Gradient Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full h-[58px] rounded-[16px] bg-gradient-to-r from-[#22C55E] to-[#0EA5E9] hover:from-[#16A34A] hover:to-[#0284C7] text-white font-semibold text-base sm:text-lg shadow-[0_12px_30px_rgba(14,165,233,0.25)] hover:shadow-[0_16px_35px_rgba(14,165,233,0.35)] hover:-translate-y-[2px] active:translate-y-0 disabled:opacity-60 disabled:pointer-events-none transition-all duration-250 ease-out flex items-center justify-center gap-2.5 mt-7 group"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Creating Account...</span>
              </>
            ) : (
              <>
                <span>Create Account</span>
                <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
              </>
            )}
          </button>
        </form>

        {/* Footer Sign In Link */}
        <div className="mt-8 pt-6 border-t border-[#D9F5E6]/60 dark:border-[#334155]/60 text-center text-sm text-[#64748B] dark:text-[#94A3B8]">
          Already have an account?{' '}
          <Link 
            to="/login" 
            className="text-[#0EA5E9] dark:text-[#38BDF8] font-semibold hover:text-[#0284C7] dark:hover:text-[#7DD3FC] hover:underline transition-colors"
          >
            Sign in
          </Link>
        </div>

      </div>
    </div>
  );
};
