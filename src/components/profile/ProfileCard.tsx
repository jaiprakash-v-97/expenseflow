import React from 'react';
import { Card, CardContent } from '../common/Card';
import { AvatarUploader } from './AvatarUploader';
import { User } from '../../types';
import { useUser } from '../../hooks/useUser';
import { CalendarDays, Mail, Wallet, ReceiptText } from 'lucide-react';
import { useExpenses } from '../../hooks/useExpenses';
import { useCurrencyFormatter } from '../../hooks/useCurrencyFormatter';

interface ProfileCardProps {
  user: User;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({ user }) => {
  const { updateProfile } = useUser();
  const { totalExpenses, transactionCount } = useExpenses();
  const formatCurrency = useCurrencyFormatter();
  const memberSince = user.createdAt ? new Date(user.createdAt).toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric'
  }) : 'Recently';

  const handleAvatarChange = (newAvatarBase64: string | undefined) => {
    updateProfile({
      avatar: newAvatarBase64
    });
  };

  return (
    <Card className="overflow-hidden border border-slate-200 dark:border-[#334155] shadow-card dark:shadow-dark-card rounded-2xl">
      <div className="h-32 w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700"></div>
      <CardContent className="px-6 pb-6 pt-0 relative">
        <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6 -mt-12 sm:-mt-16">
          <div className="bg-white dark:bg-[#111827] p-1 rounded-full shadow-lg">
            <AvatarUploader 
              avatarUrl={user.avatar} 
              name={user.name} 
              onAvatarChange={handleAvatarChange} 
            />
          </div>
          
          <div className="text-center sm:text-left flex-1 pb-2">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-[#F8FAFC]">{user.name}</h1>
            <p className="text-slate-500 dark:text-[#94A3B8] capitalize">{user.role || 'Member'}</p>
          </div>
          
          <div className="flex flex-col gap-2 pb-2 text-sm text-slate-600 dark:text-[#94A3B8]">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-slate-400" />
              <span>{user.email}</span>
            </div>
            <div className="flex items-center gap-2">
              <CalendarDays className="w-4 h-4 text-slate-400" />
              <span>Member since {memberSince}</span>
            </div>
          </div>
          
          <div className="flex flex-col gap-2 pb-2 text-sm text-slate-600 dark:text-[#94A3B8] mt-4 sm:mt-0 sm:border-l sm:border-slate-200 sm:dark:border-[#334155] sm:pl-6">
            <div className="flex items-center gap-2">
              <Wallet className="w-4 h-4 text-slate-400" />
              <span className="font-medium text-slate-900 dark:text-[#F8FAFC]">
                {formatCurrency(totalExpenses)}
              </span>
              <span className="text-xs text-slate-400 dark:text-[#94A3B8]">Total Spent</span>
            </div>
            <div className="flex items-center gap-2">
              <ReceiptText className="w-4 h-4 text-slate-400" />
              <span className="font-medium text-slate-900 dark:text-[#F8FAFC]">{transactionCount}</span>
              <span className="text-xs text-slate-400 dark:text-[#94A3B8]">Transactions</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
