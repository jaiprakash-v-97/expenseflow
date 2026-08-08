import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../common/Card';
import { LucideIcon } from 'lucide-react';

interface SettingsCardProps {
  title: string;
  icon: LucideIcon;
  description?: string;
  children: React.ReactNode;
}

export const SettingsCard: React.FC<SettingsCardProps> = ({ 
  title, 
  icon: Icon, 
  description, 
  children 
}) => {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Icon className="w-5 h-5 text-accent" />
          <CardTitle>{title}</CardTitle>
        </div>
        {description && (
          <p className="text-sm text-slate-500 dark:text-[#94A3B8] mt-1">{description}</p>
        )}
      </CardHeader>
      <CardContent>
        {children}
      </CardContent>
    </Card>
  );
};
