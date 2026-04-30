import React from 'react';
import { BarChart3, TrendingUp, Users, ShoppingBag } from 'lucide-react';

const SimpleSkeleton = ({ icon: Icon, title, subtitle }) => (
    <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
        <div className="p-6 bg-muted rounded-full text-muted-foreground animate-pulse">
            <Icon size={48} />
        </div>
        <h1 className="text-3xl font-black tracking-tight">{title}</h1>
        <p className="text-muted-foreground max-w-sm">{subtitle}</p>
    </div>
);

export const Analytics = () => (
    <SimpleSkeleton
        icon={BarChart3}
        title="Data Intelligence"
        subtitle="We are aggregating real-time data from 48 active units to build your performance clusters."
    />
);

export const SOS = () => (
    <div className="space-y-6">
        <div className="bg-red-500/10 border-2 border-red-500/20 p-8 rounded-3xl text-center">
            <div className="w-16 h-16 bg-red-500 rounded-2xl flex items-center justify-center text-white mx-auto shadow-xl shadow-red-500/40 mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><path d="M12 9v4" /><path d="M12 17h.01" /></svg>
            </div>
            <h1 className="text-4xl font-black text-red-500">EMERGENCY PROTOCOL</h1>
            <p className="text-red-700 dark:text-red-400 font-bold mt-2 uppercase tracking-widest">Active SOS Monitoring</p>
        </div>

        <div className="grid gap-4">
            {[1].map(i => (
                <div key={i} className="bg-card p-6 rounded-2xl border-2 border-red-100 dark:border-red-900/30 flex items-center justify-between animate-pulse">
                    <div className="flex items-center gap-6">
                        <img src="https://i.pravatar.cc/150?u=emp1" className="w-14 h-14 rounded-2xl" alt="" />
                        <div>
                            <h3 className="font-black text-lg">Deepak Rawat (EMP-003)</h3>
                            <p className="text-red-500 font-bold text-sm tracking-tight">STATIONARY FOR 45 MINS • CRITICAL ALERT</p>
                        </div>
                    </div>
                    <button className="bg-red-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-red-600 transition-all">
                        Dispatch Emergency Team
                    </button>
                </div>
            ))}
        </div>
    </div>
);

export const Notifications = () => (
    <SimpleSkeleton
        icon={TrendingUp}
        title="Alert Center"
        subtitle="You are caught up! No critical infrastructure warnings at the moment."
    />
);

export const Settings = () => (
    <div className="max-w-2xl space-y-8">
        <h1 className="text-3xl font-black uppercase tracking-tighter">Terminal Settings</h1>
        <div className="space-y-6">
            <div className="bg-card p-6 rounded-2xl border border-border space-y-4">
                <h4 className="font-bold uppercase text-[10px] tracking-widest text-muted-foreground">System Preferences</h4>
                <div className="flex items-center justify-between">
                    <div>
                        <p className="font-bold">Automated Dispatch</p>
                        <p className="text-xs text-muted-foreground">Allow AI to assign orders based on distance</p>
                    </div>
                    <div className="w-12 h-6 bg-accent-green rounded-full relative">
                        <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                    </div>
                </div>
            </div>

            <div className="bg-card p-6 rounded-2xl border border-border space-y-4">
                <h4 className="font-bold uppercase text-[10px] tracking-widest text-muted-foreground">Account Integrity</h4>
                <div className="flex items-center justify-between">
                    <div>
                        <p className="font-bold">Session Auto-Lock</p>
                        <p className="text-xs text-muted-foreground">Lock admin panel after 30 mins of inactivity</p>
                    </div>
                    <div className="w-12 h-6 bg-slate-200 dark:bg-slate-700 rounded-full relative">
                        <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full" />
                    </div>
                </div>
            </div>

        </div>
    </div>
);
