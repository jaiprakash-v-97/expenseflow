import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Link } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { ErrorMessage } from '../components/common/ErrorMessage';
import { Receipt, CheckCircle2 } from 'lucide-react';
import { authService } from '../services/auth.service';
import { AxiosError } from 'axios';

const forgotPasswordSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Enter a valid email address'),
});

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

export const ForgotPassword: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordFormValues) => {
    setIsLoading(true);
    setApiError(null);
    try {
      await authService.forgotPassword(data.email);
      setIsSuccess(true);
    } catch (error) {
      if (error instanceof AxiosError) {
        setApiError(error.response?.data?.message || 'Failed to request password reset.');
      } else {
        setApiError('Network error. Unable to request reset link.');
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
            Reset Password
          </h2>
          
          {!isSuccess ? (
            <>
              <p className="text-center text-slate-500 dark:text-[#94A3B8] mb-8">
                Enter your email address and we'll send you a link to reset your password.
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

                <Button type="submit" className="w-full mt-6" isLoading={isLoading} disabled={isLoading}>
                  {isLoading ? 'Sending Link...' : 'Send Reset Link'}
                </Button>
              </form>
            </>
          ) : (
            <div className="text-center py-4">
              <div className="flex justify-center mb-4">
                <CheckCircle2 size={48} className="text-green-500" />
              </div>
              <h3 className="text-lg font-medium text-secondary dark:text-[#F8FAFC] mb-2">Check your email</h3>
              <p className="text-slate-500 dark:text-[#94A3B8] mb-6">
                We've sent password reset instructions to your email address.
              </p>
            </div>
          )}

          <p className="text-center text-sm text-slate-500 mt-8">
            Remember your password?{' '}
            <Link to="/login" className="text-primary font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
