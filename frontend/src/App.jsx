import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

import Sidebar from './components/layout/Sidebar';
import TopBar from './components/layout/TopBar';
import MobileNav from './components/layout/MobileNav';
import ErrorBoundary from './components/common/ErrorBoundary';


/**
 * App Layout Wrapper
 * 
 * 1. Uses <Outlet /> for rendering nested routes (Dashboard, Employees, etc.)
 * 2. Manages global UI state (Sidebar, Dark Mode, Mobile Menu)
 * 3. Enforces min-h-screen for consistent layout
 */
const App = () => {
  const [isSidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDarkMode, setDarkMode] = useState(false);
  const location = useLocation();

  const isLoginPage = location.pathname === '/login' || location.pathname === '/register';

  // Apply dark mode theme
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Login/Register pages are standalone (no layout)
  if (isLoginPage) {
    return <Outlet />;
  }

  return (
    <div className="relative min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <div className="flex h-screen overflow-hidden">
        {/* Sidebar: Visible on LG+ screens */}
        <Sidebar
          isCollapsed={isSidebarCollapsed}
          setCollapsed={setSidebarCollapsed}
        />

        <div className="flex flex-col flex-1 min-w-0 overflow-hidden relative">
          {/* TopBar: Global header */}
          <TopBar
            onMenuClick={() => setMobileMenuOpen(true)}
            isDarkMode={isDarkMode}
            toggleDarkMode={() => setDarkMode(!isDarkMode)}
          />

          {/* Main Content: Where Dashboard renders via <Outlet /> */}
          <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 custom-scrollbar">
            <div className="max-w-[1600px] mx-auto w-full">
              <ErrorBoundary>
                <Outlet />
              </ErrorBoundary>
            </div>
          </main>

        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      <MobileNav isOpen={isMobileMenuOpen} setIsOpen={setMobileMenuOpen} />
    </div>
  );
};



export default App;
