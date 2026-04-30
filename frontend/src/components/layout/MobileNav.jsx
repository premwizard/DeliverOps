import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    ShoppingBag,
    Map as MapIcon,
    LocateFixed,
    X,
    TrendingUp,
    ShieldAlert,
    Package,
    BarChart3,
    FileText,
    BellRing,
    Settings
} from 'lucide-react';

import { cn } from '../../utils/utils';
import { motion, AnimatePresence } from 'framer-motion';

const MobileNav = ({ isOpen, setIsOpen }) => {
    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
        { icon: Users, label: 'Employees', path: '/employees' },
        { icon: ShoppingBag, label: 'Orders', path: '/orders' },
        { icon: MapIcon, label: 'Routes', path: '/routes' },
        { icon: LocateFixed, label: 'Live Tracking', path: '/tracking' },
        { icon: BarChart3, label: 'Analytics', path: '/analytics' },
        { icon: FileText, label: 'Reports', path: '/reports' },
        { icon: ShieldAlert, label: 'SOS Alerts', path: '/sos' },
        { icon: BellRing, label: 'Notifications', path: '/notifications' },
        { icon: Settings, label: 'Settings', path: '/settings' },
    ];



    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsOpen(false)}
                        className="fixed inset-0 bg-gray-950/60 backdrop-blur-sm z-[50] lg:hidden"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '-100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '-100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed inset-y-0 left-0 w-[280px] bg-gray-950 text-white z-[60] lg:hidden flex flex-col shadow-2xl"
                    >
                        <div className="p-6 flex items-center justify-between border-b border-white/5">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-red-600 rounded-lg">
                                    <Package size={20} className="text-white" />
                                </div>
                                <span className="font-black text-lg tracking-tighter italic">VIVA LOGISTICS</span>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-2 hover:bg-white/10 rounded-xl transition-colors"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                            {navItems.map((item) => (
                                <NavLink
                                    key={item.label}
                                    to={item.path}
                                    onClick={() => setIsOpen(false)}
                                    className={({ isActive }) => cn(
                                        "flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-200",
                                        isActive
                                            ? "bg-red-600 text-white shadow-lg shadow-red-500/20"
                                            : "text-gray-400 hover:bg-white/5 hover:text-white"
                                    )}
                                >
                                    <item.icon size={20} />
                                    <span className="font-bold text-sm">{item.label}</span>
                                </NavLink>
                            ))}
                        </nav>

                        <div className="p-6 border-t border-white/5">
                            <div className="bg-white/5 rounded-2xl p-4">
                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-1">System Status</p>
                                <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                    <span className="text-xs font-bold">Encrypted Node Active</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};


export default MobileNav;
