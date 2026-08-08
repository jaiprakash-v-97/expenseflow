import React from 'react';
import { useNotifications } from '../../hooks/useNotifications';
import { CheckCircle2, Circle, Info, AlertCircle, X, Trash2 } from 'lucide-react';
import { Notification } from '../../types';
import { formatDistanceToNow } from 'date-fns';

interface Props {
  onClose: () => void;
}

const getIcon = (type: string) => {
  switch (type) {
    case 'success': return <CheckCircle2 className="w-5 h-5 text-green-500" />;
    case 'error': return <AlertCircle className="w-5 h-5 text-red-500" />;
    default: return <Info className="w-5 h-5 text-blue-500" />;
  }
};

export const NotificationPanel: React.FC<Props> = ({ onClose }) => {
  const { notifications, markAsRead, markAllAsRead, deleteNotification } = useNotifications();

  return (
    <div className="absolute top-full right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col max-h-[500px]">
      <div className="p-4 border-b border-slate-200 dark:border-[#334155] flex justify-between items-center bg-slate-50 dark:bg-[#1F2937]">
        <h3 className="font-semibold text-slate-900 dark:text-[#F8FAFC]">Notifications</h3>
        <div className="flex items-center gap-3">
          {notifications.length > 0 && (
            <button 
              onClick={markAllAsRead}
              className="text-xs text-primary hover:underline font-medium"
            >
              Mark all read
            </button>
          )}
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-[#F8FAFC]">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="p-8 text-center text-slate-500 dark:text-[#94A3B8]">
            <div className="w-12 h-12 bg-slate-100 dark:bg-[#1F2937] rounded-full flex items-center justify-center mx-auto mb-3">
              <CheckCircle2 className="w-6 h-6 text-slate-400" />
            </div>
            <p>You're all caught up!</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-[#334155]">
            {notifications.map((notif: Notification) => (
              <div 
                key={notif.id} 
                className={`p-4 flex gap-3 group transition-colors ${!notif.read ? 'bg-blue-50/50 dark:bg-blue-900/10' : 'hover:bg-slate-50 dark:hover:bg-slate-800/30'}`}
              >
                <div className="flex-shrink-0 mt-0.5">
                  {getIcon(notif.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start gap-2">
                    <p className={`text-sm font-medium ${!notif.read ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300'}`}>
                      {notif.title}
                    </p>
                    <span className="text-[10px] text-slate-400 whitespace-nowrap mt-1">
                      {formatDistanceToNow(new Date(notif.createdAt), { addSuffix: true })}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                    {notif.message}
                  </p>
                  <div className="flex items-center gap-4 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    {!notif.read && (
                      <button 
                        onClick={() => markAsRead(notif.id)}
                        className="text-xs flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
                      >
                        <Circle className="w-3 h-3" /> Mark read
                      </button>
                    )}
                    <button 
                      onClick={() => deleteNotification(notif.id)}
                      className="text-xs flex items-center gap-1 text-red-500 hover:text-red-600"
                    >
                      <Trash2 className="w-3 h-3" /> Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
