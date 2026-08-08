import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../common/Card';
import { useNotifications } from '../../hooks/useNotifications';
import { Activity, Bell } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export const ActivitySection: React.FC = () => {
  const { notifications } = useNotifications();

  // Show only the latest 5 activities
  const recentActivities = notifications.slice(0, 5);

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-indigo-500" />
          <CardTitle>Recent Activity</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        {recentActivities.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="p-3 bg-slate-100 dark:bg-[#1F2937] rounded-full mb-3">
              <Bell className="w-6 h-6 text-slate-400" />
            </div>
            <p className="text-slate-500 dark:text-[#94A3B8]">No recent activity</p>
          </div>
        ) : (
          <div className="space-y-6">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex gap-4 relative">
                <div className="flex-none relative">
                  <div className="absolute top-8 bottom-[-24px] left-1/2 w-px bg-slate-200 dark:bg-[#334155] -translate-x-1/2 last:hidden"></div>
                  <div className={`p-2 rounded-full relative z-10 ${
                    activity.type === 'success' ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400' :
                    activity.type === 'error' ? 'bg-red-100 text-red-600 dark:bg-red-950/40 dark:text-red-400' :
                    activity.type === 'warning' ? 'bg-amber-100 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400' :
                    'bg-indigo-100 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400'
                  }`}>
                    <Bell className="w-4 h-4" />
                  </div>
                </div>
                <div className="flex-1 pb-1">
                  <p className="text-sm font-medium text-slate-900 dark:text-[#F8FAFC]">
                    {activity.title}
                  </p>
                  <p className="text-sm text-slate-500 dark:text-[#94A3B8] mt-0.5">
                    {activity.message}
                  </p>
                  <p className="text-xs text-slate-400 dark:text-[#94A3B8] mt-1">
                    {formatDistanceToNow(new Date(activity.createdAt), { addSuffix: true })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
