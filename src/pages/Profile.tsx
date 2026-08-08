import React from 'react';
import { useTranslation } from 'react-i18next';
import { PageHeader } from '../components/common/PageHeader';
import { useUser } from '../hooks/useUser';
import { ProfileCard } from '../components/profile/ProfileCard';
import { ProfileForm } from '../components/profile/ProfileForm';
import { ChangePasswordForm } from '../components/profile/ChangePasswordForm';
import { AccountSummary } from '../components/profile/AccountSummary';
import { ActivitySection } from '../components/profile/ActivitySection';

export const Profile: React.FC = () => {
  const { userProfile, isLoadingProfile } = useUser();
  const { t } = useTranslation();

  if (isLoadingProfile || !userProfile) {
    return (
      <div className="flex items-center justify-center h-64 text-slate-500">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-10">
      <PageHeader 
        title={t('profile.title')} 
        description={t('profile.description')}
      />

      <div className="grid gap-6">
        {/* Top Header Card */}
        <ProfileCard user={userProfile} />

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Content Area (2/3 width on large screens) */}
          <div className="lg:col-span-2 space-y-6">
            <ProfileForm user={userProfile} />
            <ChangePasswordForm />
          </div>

          {/* Sidebar Area (1/3 width on large screens) */}
          <div className="lg:col-span-1 space-y-6">
            <AccountSummary user={userProfile} />
            <ActivitySection />
          </div>
        </div>
      </div>
    </div>
  );
};
