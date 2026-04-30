import React, { useState } from 'react';
import Sidebar from './Sidebar';
import TopNav from './TopNav';

const DashboardLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(v => !v);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <div className={`min-h-screen ${isDark ? 'bg-neutral-900 text-white' : 'bg-neutral-50 text-slate-900'}`}>
      <div className="flex">
        <div className="flex-shrink-0">
          <Sidebar collapsed={collapsed} />
        </div>

        <div className="flex-1 flex flex-col min-h-screen">
          <TopNav onToggleTheme={toggleTheme} isDark={isDark} />
          <main className="p-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
