import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { SidebarProvider } from '../contexts/SidebarContext';

export const DashboardLayout: React.FC = () => {
  return (
    <SidebarProvider>
      <div className="flex h-screen bg-slate-50 dark:bg-[#0F172A] font-sans transition-colors duration-200 overflow-hidden">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden min-w-0">
          <Navbar />
          <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50 dark:bg-[#0F172A] transition-colors duration-200">
            <div className="container mx-auto px-4 sm:px-6 py-8">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};
