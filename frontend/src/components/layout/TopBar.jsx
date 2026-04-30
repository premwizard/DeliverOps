import React, { useState } from 'react';
import { Search, Bell, Moon, Sun, Menu, User, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Button from '../common/Button';

const TopBar = ({ onMenuClick, isDarkMode, toggleDarkMode }) => {
  const { currentUser, userProfile, userRole, logout, loading } = useAuth();
  const navigate = useNavigate();
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 bg-background/80 backdrop-blur-md px-4 md:px-6 border-b">
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden"
        onClick={onMenuClick}
      >
        <Menu className="h-6 w-6" />
        <span className="sr-only">Toggle menu</span>
      </Button>

      <div className="flex-1">
        <form className="relative max-w-md hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search orders, employees, routes..."
            className="w-full h-10 pl-10 pr-4 rounded-xl border border-input bg-muted/40 text-sm focus:outline-none focus:ring-2 focus:ring-accent-green/50 transition-all"
          />
        </form>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <Button variant="ghost" size="icon" onClick={toggleDarkMode}>
          {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </Button>

        <div className="relative">
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-accent-red ring-2 ring-background ring-offset-0" />
          </Button>
        </div>

        <div className="h-8 w-px bg-border mx-1" />

        {/* User Menu */}
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-3 pl-2 hover:bg-gray-100 rounded-lg p-1 transition"
          >
            <div className="hidden text-right md:block">
              <p className="text-xs font-semibold leading-none">
                {loading ? 'Loading...' : (userProfile?.displayName || currentUser?.displayName || currentUser?.email?.split('@')[0] || 'No Name')}
              </p>
              <p className="text-[10px] text-muted-foreground font-medium uppercase mt-0.5 tracking-wider">
                {loading ? 'Loading...' : (userRole || '—')}
              </p>
            </div>
            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white">
              <User className="h-5 w-5" />
            </div>
          </button>

          {/* User Dropdown */}
          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
              <div className="p-4 border-b border-gray-100">
                <p className="text-sm font-semibold text-gray-900">
                  {currentUser?.email || userProfile?.email || '—'}
                </p>
                <p className="text-xs text-gray-500 mt-1">Role: {userRole || '—'}</p>
              </div>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 transition"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default TopBar;
