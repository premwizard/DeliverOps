import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    ShoppingBag,
    Wallet,
    Map as MapIcon,
    LocateFixed,
    BarChart3,
    FileText,
    BellRing,
    Settings,
    AlertTriangle,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react';
import { cn } from '../../utils/utils';
import { useAuth } from '../../hooks/useAuth';

const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: Users, label: 'Employees', path: '/employees' },
    { icon: ShoppingBag, label: 'Orders', path: '/orders' },
    { icon: MapIcon, label: 'Routes', path: '/routes' },
    { icon: LocateFixed, label: 'Live Tracking', path: '/tracking' },
    { icon: BarChart3, label: 'Analytics', path: '/analytics' },
    { icon: FileText, label: 'Reports', path: '/reports' },
    { icon: Wallet, label: 'Financials', path: '/financials' },
    { icon: AlertTriangle, label: 'SOS Alerts', path: '/sos' },
    { icon: BellRing, label: 'Notifications', path: '/notifications' },
    { icon: Settings, label: 'Settings', path: '/settings' },
];

const Sidebar = ({ isCollapsed, setCollapsed }) => {
    return (
        <div
                className={cn(
                    "hidden lg:flex flex-col h-screen bg-primary text-white sticky top-0 left-0 z-40 transition-all duration-300 ease-in-out border-r border-white/5",
                )}
            >
            <div className="flex items-center justify-between p-6">
                {!isCollapsed && (
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center shadow-lg shadow-red-600/20">
                            <ShoppingBag className="text-white w-4 h-4" />
                        </div>
                        <span className="font-black text-xl tracking-tighter italic">Delivery Boss</span>
                    </div>
                )}
                <button
                    onClick={() => setCollapsed(!isCollapsed)}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                    {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
                </button>
            </div>

            <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto custom-scrollbar">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => cn(
                            "flex items-center gap-4 px-3 py-3 rounded-xl transition-all duration-200 group relative",
                            isActive
                                ? "bg-red-600 text-white shadow-lg shadow-red-600/20"
                                : "text-slate-400 hover:bg-white/5 hover:text-white"
                        )}
                    >
                        <item.icon className={cn("min-w-[20px] transition-transform group-hover:scale-110")} size={20} />
                        {!isCollapsed && (
                            <span className="font-medium whitespace-nowrap">{item.label}</span>
                        )}
                        {isCollapsed && (
                            <div className="absolute left-full ml-4 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                                {item.label}
                            </div>
                        )}
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-white/5">
                <div className={cn(
                    "bg-white/5 rounded-2xl p-4 transition-all duration-300",
                    isCollapsed && "p-2 items-center"
                )}>
                    <AuthProfile isCollapsed={isCollapsed} />
                </div>
            </div>
        </div>
    );
};

const AuthProfile = ({ isCollapsed }) => {
    const { currentUser, userProfile, userRole, loading } = useAuth();

    const displayName = userProfile?.displayName || currentUser?.displayName || currentUser?.email?.split('@')[0] || 'No Name';
    const roleLabel = userRole || '—';
    const avatarSrc = currentUser?.photoURL || (displayName ? `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=0D8ABC&color=fff` : `https://i.pravatar.cc/150?u=${encodeURIComponent(currentUser?.email || 'user')}`);

    return (
        <div className="flex items-center gap-3">
            <img
                src={avatarSrc}
                className="w-10 h-10 rounded-full border-2 border-accent-green/30"
                alt={displayName}
            />
            {!isCollapsed && (
                <div className="overflow-hidden">
                    <p className="text-sm font-semibold truncate">{loading ? 'Loading...' : displayName}</p>
                    <p className="text-xs text-slate-400 truncate">{loading ? 'Loading...' : roleLabel}</p>
                </div>
            )}
        </div>
    );
};

export default Sidebar;
