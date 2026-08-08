import React from 'react';
import { Menu } from 'lucide-react';
import { GlobalSearch } from '../components/search/GlobalSearch';
import { NotificationBell } from '../components/notifications/NotificationBell';
import { ProfileDropdown } from '../components/profile/ProfileDropdown';
import { useSidebar } from '../contexts/SidebarContext';

export const Navbar: React.FC = () => {
  const { toggleMobileOpen } = useSidebar();

  return (
    <header className="h-16 bg-white dark:bg-[#111827] border-b border-slate-200 dark:border-[#334155] flex items-center justify-between px-6 transition-colors duration-200 shrink-0">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleMobileOpen}
          className="md:hidden p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-[#1F2937] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors"
          aria-label="Toggle Menu"
        >
          <Menu className="w-6 h-6" />
        </button>
        <div className="hidden md:flex relative z-40">
          <GlobalSearch />
        </div>
      </div>

      <div className="flex items-center gap-4 z-40">
        <NotificationBell />
        <ProfileDropdown />
      </div>
    </header>
  );
};
