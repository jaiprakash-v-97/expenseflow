import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardHeader, CardTitle, CardContent } from '../common/Card';
import { Input } from '../common/Input';
import { Button } from '../common/Button';
import { ErrorMessage } from '../common/ErrorMessage';
import { useToast } from '../../hooks/useToast';
import { KeyRound, Eye, EyeOff } from 'lucide-react';

const passwordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z.string().min(1, 'New password is required').min(8, 'New password must be at least 8 characters'),
  confirmPassword: z.string().min(1, 'Confirm password is required'),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"], // path of error
});

type PasswordFormValues = z.infer<typeof passwordSchema>;

export const ChangePasswordForm: React.FC = () => {
  const { success, error: toastError } = useToast();
  const { t } = useTranslation();
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
  });

  const onSubmit = async (_data: PasswordFormValues) => {
    setFormError(null);
    try {
      // Mock API call delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      success('Password changed successfully');
      reset();
    } catch (error) {
      setFormError('Unable to update password. Please try again.');
      toastError('Failed to update password');
    }
  };

  const toggleCurrent = () => setShowCurrent(!showCurrent);
  const toggleNew = () => setShowNew(!showNew);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <KeyRound className="w-5 h-5 text-accent" />
          <CardTitle>{t('profile.changePassword')}</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-md">
          <ErrorMessage message={formError} />

          <div className="relative">
            <Input
              label={t('profile.currentPassword')}
              type={showCurrent ? "text" : "password"}
              {...register('currentPassword')}
              error={errors.currentPassword?.message}
              disabled={isSubmitting}
            />
            <button 
              type="button" 
              onClick={toggleCurrent}
              className={`absolute right-3 top-[34px] text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 ${errors.currentPassword ? 'hidden' : ''}`}
            >
              {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          
          <div className="relative">
            <Input
              label={t('profile.newPassword')}
              type={showNew ? "text" : "password"}
              {...register('newPassword')}
              error={errors.newPassword?.message}
              disabled={isSubmitting}
            />
            <button 
              type="button" 
              onClick={toggleNew}
              className={`absolute right-3 top-[34px] text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 ${errors.newPassword ? 'hidden' : ''}`}
            >
              {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          <div className="relative">
            <Input
              label={t('profile.confirmPassword')}
              type={showNew ? "text" : "password"} // sync with new password visibility
              {...register('confirmPassword')}
              error={errors.confirmPassword?.message}
              disabled={isSubmitting}
            />
          </div>
          
          <div className="pt-2">
            <Button 
              type="submit" 
              variant="primary"
              isLoading={isSubmitting}
              disabled={isSubmitting}
              className="w-full sm:w-auto"
            >
              {isSubmitting ? 'Updating...' : t('buttons.update')}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};
