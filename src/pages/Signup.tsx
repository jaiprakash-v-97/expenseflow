import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { ErrorMessage } from '../components/common/ErrorMessage';
import { useToast } from '../hooks/useToast';
import { useAuth } from '../contexts/AuthContext';
import { Receipt } from 'lucide-react';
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
    <div className="flex min-h-screen bg-background items-center justify-center p-4">
      <div className="w-full max-w-md bg-cards rounded-xl shadow-xl overflow-hidden border border-slate-200 dark:border-[#334155]">
        <div className="p-8">
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="bg-primary/10 p-3 rounded-full text-primary">
              <Receipt size={32} />
            </div>
          </div>
          
          <h2 className="text-2xl font-bold text-center text-secondary dark:text-[#F8FAFC] mb-2">
            Create an Account
          </h2>
          <p className="text-center text-slate-500 dark:text-[#94A3B8] mb-8">
            Join {APP_NAME} to manage your expenses
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <ErrorMessage message={apiError} />

            <Input
              label="Full Name"
              type="text"
              placeholder="Enter your full name"
              {...register('name')}
              error={errors.name?.message}
            />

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
              placeholder="Create a password"
              {...register('password')}
              error={errors.password?.message}
            />

            <Input
              label="Confirm Password"
              type="password"
              placeholder="Confirm your password"
              {...register('confirmPassword')}
              error={errors.confirmPassword?.message}
            />

            <Button type="submit" className="w-full mt-6" isLoading={isLoading} disabled={isLoading}>
              {isLoading ? 'Creating account...' : 'Sign Up'}
            </Button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-8">
            Already have an account?{' '}
            <Link to="/login" className="text-primary font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
