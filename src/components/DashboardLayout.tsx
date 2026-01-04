// Dashboard layout component - provides common layout for authenticated pages
import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';

const DashboardLayout: React.FC = () => {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <Header 
        showMenuButton 
        onMenuClick={() => setSidebarOpen(true)} 
      />
      <Sidebar 
        role={user.role} 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
      />
      <div className="md:pl-64 pt-16">
        <main className="px-2 py-2 md:px-4 md:py-3 lg:px-6 lg:py-4 animate-fade-in">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
