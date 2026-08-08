import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardHeader, CardTitle, CardContent } from '../common/Card';
import { Input } from '../common/Input';
import { Button } from '../common/Button';
import { ErrorMessage } from '../common/ErrorMessage';
import { User } from '../../types';
import { useUser } from '../../hooks/useUser';
import { useToast } from '../../hooks/useToast';
import { User as UserIcon } from 'lucide-react';

const profileSchema = z.object({
  name: z.string().min(1, 'Name is required').min(2, 'Full name must be at least 2 characters'),
  email: z.string().min(1, 'Email is required').email('Enter a valid email address'),
  avatar: z.string().url('Please enter a valid image URL').optional().or(z.literal('')),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

interface ProfileFormProps {
  user: User;
}

export const ProfileForm: React.FC<ProfileFormProps> = ({ user }) => {
  const { updateProfile } = useUser();
  const { success, error: toastError } = useToast();
  const { t } = useTranslation();
  const [isEditing, setIsEditing] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user.name,
      email: user.email,
      avatar: user.avatar || '',
    },
  });

  const onSubmit = async (data: ProfileFormValues) => {
    setFormError(null);
    try {
      // Mock API call delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      await updateProfile({
        name: data.name,
        email: data.email,
        avatar: data.avatar || undefined,
      });
      
      success('Profile updated successfully');
      setIsEditing(false);
    } catch (error) {
      setFormError('Unable to update profile. Please try again.');
      toastError('Failed to update profile');
    }
  };

  const handleCancel = () => {
    reset({ name: user.name, email: user.email, avatar: user.avatar || '' });
    setFormError(null);
    setIsEditing(false);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <UserIcon className="w-5 h-5 text-accent" />
          <CardTitle>{t('profile.title')}</CardTitle>
        </div>
        {!isEditing && (
          <Button variant="outline" onClick={() => setIsEditing(true)}>
            {t('profile.editProfile')}
          </Button>
        )}
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <ErrorMessage message={formError} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label={t('profile.fullName')}
              {...register('name')}
              error={errors.name?.message}
              disabled={!isEditing || isSubmitting}
            />
            <Input
              label={t('profile.email')}
              type="email"
              {...register('email')}
              error={errors.email?.message}
              disabled={!isEditing || isSubmitting}
            />
            <div className="md:col-span-2">
              <Input
                label="Avatar URL"
                type="url"
                placeholder="https://example.com/avatar.jpg"
                {...register('avatar')}
                error={errors.avatar?.message}
                disabled={!isEditing || isSubmitting}
              />
            </div>
          </div>
          
          {isEditing && (
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-200 dark:border-[#334155] mt-6">
              <Button 
                type="button" 
                variant="outline" 
                onClick={handleCancel}
                disabled={isSubmitting}
              >
                {t('buttons.cancel')}
              </Button>
              <Button 
                type="submit" 
                variant="primary"
                isLoading={isSubmitting}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Saving...' : t('buttons.save')}
              </Button>
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  );
};
