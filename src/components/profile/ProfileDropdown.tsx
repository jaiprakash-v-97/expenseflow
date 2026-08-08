import React, { useState, useRef, useEffect } from 'react';
import { User, Settings, Bell, HelpCircle, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useUser } from '../../hooks/useUser';

export const ProfileDropdown: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  const { logout } = useAuth();
  const { userProfile } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavigation = (path: string) => {
    setIsOpen(false);
    navigate(path);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-[#334155] focus:outline-none"
      >
        <div className="hidden md:block text-right">
          <p className="text-sm font-medium text-slate-700 dark:text-[#F8FAFC]">{userProfile?.name || 'Guest'}</p>
          <p className="text-xs text-slate-500 dark:text-[#94A3B8] capitalize">{userProfile?.role || 'User'}</p>
        </div>
        <img 
          src={userProfile?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(userProfile?.name || 'Guest')}&background=0D8ABC&color=fff`} 
          alt="User profile" 
          className="w-9 h-9 rounded-full object-cover border-2 border-slate-200 dark:border-[#334155]"
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] rounded-2xl shadow-2xl z-50 overflow-hidden py-1">
          <div className="px-4 py-3 border-b border-slate-200 dark:border-[#334155] md:hidden">
            <p className="text-sm font-medium text-slate-900 dark:text-[#F8FAFC]">{userProfile?.name}</p>
            <p className="text-xs text-slate-500 dark:text-[#94A3B8] truncate">{userProfile?.email}</p>
          </div>
          
          <div className="py-1">
            <button onClick={() => handleNavigation('/profile')} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 dark:text-[#94A3B8] hover:bg-slate-50 dark:hover:bg-[#1F2937] dark:hover:text-[#F8FAFC] transition-colors">
              <User className="w-4 h-4 text-slate-400" /> My Profile
            </button>
            <button onClick={() => handleNavigation('/settings')} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 dark:text-[#94A3B8] hover:bg-slate-50 dark:hover:bg-[#1F2937] dark:hover:text-[#F8FAFC] transition-colors">
              <Settings className="w-4 h-4 text-slate-400" /> Settings
            </button>
            <button onClick={() => handleNavigation('/settings?tab=notifications')} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 dark:text-[#94A3B8] hover:bg-slate-50 dark:hover:bg-[#1F2937] dark:hover:text-[#F8FAFC] transition-colors">
              <Bell className="w-4 h-4 text-slate-400" /> Notifications
            </button>
            <button onClick={() => handleNavigation('/help')} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 dark:text-[#94A3B8] hover:bg-slate-50 dark:hover:bg-[#1F2937] dark:hover:text-[#F8FAFC] transition-colors">
              <HelpCircle className="w-4 h-4 text-slate-400" /> Help Center
            </button>
          </div>
          
          <div className="border-t border-slate-200 dark:border-[#334155] py-1">
            <button 
              onClick={() => setShowLogoutConfirm(true)}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>
      )}

      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-slate-900/60 dark:bg-black/80 backdrop-blur-md z-[100] flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] rounded-2xl p-6 max-w-sm w-full shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <h3 className="text-xl font-bold text-slate-900 dark:text-[#F8FAFC] mb-2">Sign out</h3>
            <p className="text-slate-500 dark:text-[#94A3B8] mb-6 text-sm">
              Are you sure you want to sign out? You will need to log back in to access your expenses.
            </p>
            <div className="flex justify-end gap-3">
              <button 
                onClick={() => setShowLogoutConfirm(false)}
                className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-[#F8FAFC] bg-white dark:bg-[#1E293B] border border-slate-300 dark:border-[#334155] rounded-xl hover:bg-slate-50 dark:hover:bg-[#374151] transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleLogout}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors"
              >
                Sign out
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
