import React from 'react';
import { Search, Bell, Moon, Sun } from 'lucide-react';
import Button from '../common/Button';

const TopNav = ({ onToggleTheme, isDark }) => {
  return (
    <header className="w-full flex items-center justify-between gap-4 p-4 border-b border-border bg-background">
      <div className="flex items-center gap-4 w-full">
        <div className="relative flex-1">
          <input placeholder="Search orders, employees, areas..." className="w-full rounded-xl border border-input px-4 py-2 pl-10 text-sm focus:ring-2 focus:ring-primary/30" />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        </div>

        <div className="hidden sm:flex items-center gap-2">
          <Button variant="ghost" size="icon">
            <Bell className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" onClick={onToggleTheme}>
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </Button>
          <div className="flex items-center gap-2 px-3 py-1 rounded-lg hover:bg-accent/40">
            <img src="https://i.pravatar.cc/40" className="w-8 h-8 rounded-full" alt="profile" />
            <div className="hidden sm:block text-sm">
              <div className="font-semibold">Admin</div>
              <div className="text-xs text-muted-foreground">superadmin</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopNav;
