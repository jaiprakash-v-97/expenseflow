import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LayoutDashboard, Receipt, PieChart, Settings, UserCircle, LogOut, ChevronLeft, ChevronRight } from 'lucide-react';
import { useSidebar } from '../contexts/SidebarContext';
import { useAuth } from '../contexts/AuthContext';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const Sidebar: React.FC = () => {
  const { isMobileOpen, isCollapsed, closeMobile, toggleCollapse } = useSidebar();
  const { logout } = useAuth();
  const { t } = useTranslation();

  const navItems = [
    { icon: LayoutDashboard, label: t('nav.dashboard'), path: '/' },
    { icon: Receipt, label: t('nav.expenses'), path: '/expenses' },
    { icon: PieChart, label: t('nav.reports'), path: '/reports' },
  ];

  const bottomNavItems = [
    { icon: Settings, label: t('nav.settings'), path: '/settings' },
    { icon: UserCircle, label: t('nav.profile'), path: '/profile' },
  ];

  const getNavLinkClass = (isActive: boolean) =>
    twMerge(
      clsx(
        'flex items-center rounded-xl transition-all duration-200 group relative',
        isCollapsed ? 'justify-center p-3' : 'gap-3 px-4 py-3',
        isActive
          ? 'bg-indigo-50 dark:bg-indigo-600/20 text-indigo-600 dark:text-indigo-400 font-medium shadow-sm shadow-indigo-500/5 ring-1 ring-indigo-500/20'
          : 'text-slate-600 dark:text-[#94A3B8] hover:bg-slate-100 dark:hover:bg-[#1F2937] hover:text-slate-900 dark:hover:text-[#F8FAFC]'
      )
    );

  const getLabelClass = () =>
    twMerge(
      clsx(
        'whitespace-nowrap transition-opacity duration-300',
        isCollapsed ? 'opacity-0 w-0 overflow-hidden absolute' : 'opacity-100 w-auto static'
      )
    );

  const renderTooltip = (label: string) => {
    if (!isCollapsed) return null;
    return (
      <div className="absolute left-full ml-3 px-2 py-1 bg-slate-800 dark:bg-[#1F2937] border dark:border-[#334155] text-white text-xs rounded-md opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 z-50 whitespace-nowrap hidden md:block">
        {label}
      </div>
    );
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300"
          onClick={closeMobile}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={twMerge(
          clsx(
            'bg-white dark:bg-[#111827] border-r border-slate-200 dark:border-[#334155] flex flex-col h-full transition-all duration-300 ease-in-out shrink-0 z-50',
            // Mobile positioning
            'fixed inset-y-0 left-0',
            isMobileOpen ? 'translate-x-0' : '-translate-x-full',
            // Desktop/Tablet positioning
            'md:relative md:translate-x-0',
            // Width classes
            isCollapsed ? 'md:w-20' : 'w-64'
          )
        )}
      >
        <div className={clsx("p-6 flex items-center", isCollapsed ? "justify-center" : "justify-between")}>
          <div className="flex items-center gap-2 overflow-hidden">
            <Receipt className="text-primary shrink-0 w-8 h-8" />
            <h2 className={twMerge(
              clsx(
                'text-xl font-bold text-slate-800 dark:text-[#F8FAFC] transition-opacity duration-300 whitespace-nowrap',
                isCollapsed ? 'opacity-0 w-0 absolute' : 'opacity-100 w-auto relative'
              )
            )}>
              ExpenseFlow
            </h2>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2 overflow-y-auto overflow-x-hidden scrollbar-hide py-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={closeMobile}
              className={({ isActive }) => getNavLinkClass(isActive)}
            >
              <item.icon className="w-5 h-5 shrink-0" />
              <span className={getLabelClass()}>{item.label}</span>
              {renderTooltip(item.label)}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-200 dark:border-[#334155]">
          <div className="space-y-2">
            {bottomNavItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={closeMobile}
                className={({ isActive }) => getNavLinkClass(isActive)}
              >
                <item.icon className="w-5 h-5 shrink-0" />
                <span className={getLabelClass()}>{item.label}</span>
                {renderTooltip(item.label)}
              </NavLink>
            ))}
            <button 
              onClick={logout}
              className={twMerge(
                clsx(
                  'w-full flex items-center rounded-xl transition-all duration-200 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 font-medium group relative',
                  isCollapsed ? 'justify-center p-3' : 'gap-3 px-4 py-3'
                )
              )}
            >
              <LogOut className="w-5 h-5 shrink-0" />
              <span className={getLabelClass()}>{t('nav.logout')}</span>
              {renderTooltip(t('nav.logout'))}
            </button>
          </div>
        </div>
        
        {/* Collapse Toggle Button (Tablet/Desktop only) */}
        <button
          onClick={toggleCollapse}
          className="hidden md:flex absolute -right-3 top-10 bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#334155] rounded-full p-1 text-slate-400 hover:text-slate-600 dark:hover:text-[#F8FAFC] shadow-sm z-50 transition-transform hover:scale-110"
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </aside>
    </>
  );
};
