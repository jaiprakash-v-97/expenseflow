import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { ErrorMessage } from '../components/common/ErrorMessage';
import { Receipt } from 'lucide-react';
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
      rememberMe: false,
    }
  });

  useEffect(() => {
    // Check if there is a remembered email
    const rememberedEmail = localStorage.getItem('expenseflow_remembered_email');
    if (rememberedEmail) {
      setValue('email', rememberedEmail);
      setValue('rememberMe', true);
    }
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
      } else {
        localStorage.removeItem('expenseflow_remembered_email');
      }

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
    <div className="flex min-h-screen bg-background items-center justify-center p-4">
      <div className="w-full max-w-md bg-cards rounded-xl shadow-xl overflow-hidden border border-slate-200 dark:border-[#334155]">
        <div className="p-8">
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="bg-primary/10 p-3 rounded-full text-primary">
              <Receipt size={32} />
            </div>
          </div>
          
          <h2 className="text-2xl font-bold text-center text-secondary dark:text-[#F8FAFC] mb-2">
            Welcome back to {APP_NAME}
          </h2>
          <p className="text-center text-slate-500 dark:text-[#94A3B8] mb-8">
            Please enter your details to sign in
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <ErrorMessage message={apiError} />

            <Input
              label="Email"
              type="email"
              placeholder="Enter your email"
              {...register('email')}
              error={errors.email?.message}
            />
            
            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              {...register('password')}
              error={errors.password?.message}
            />

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer text-slate-600 dark:text-[#94A3B8]">
                <input 
                  type="checkbox" 
                  {...register('rememberMe')}
                  className="rounded border-slate-300 dark:border-[#334155] text-primary focus:ring-primary" 
                />
                Remember me
              </label>
              <Link to="/forgot-password" className="text-primary hover:underline font-medium">
                Forgot password?
              </Link>
            </div>

            <Button type="submit" className="w-full mt-6" isLoading={isLoading} disabled={isLoading}>
              {isLoading ? 'Logging in...' : 'Sign In'}
            </Button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-8">
            Don't have an account?{' '}
            <Link to="/signup" className="text-primary font-medium hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
