import React, { useState, useEffect } from 'react';
import {
    ShoppingBag,
    Truck,
    Users,
    Search,
    Filter,
    ArrowRight,
    MapPin,
    TrendingUp,
    AlertTriangle
} from 'lucide-react';

import StatCard from '../components/cards/StatCard';
import MapView from '../components/map/MapView';
import EmployeeCard from '../components/cards/EmployeeCard';
import { mockEmployees, stats } from '../utils/mockData';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Skeleton from '../components/common/Skeleton';
import { useLocations } from '../hooks/useLocations';

const Dashboard = () => {
    const { locations, loading } = useLocations();
    const [searchTerm, setSearchTerm] = useState('');


    /**
     * DASHBOARD INITIALIZATION
     * 1. Check Firestore collections (Simulated for now per architect requirements)
     * 2. If empty, apply high-quality mock fallbacks
     * 3. Set loading state to false
     */
    // Simulation logic removed in favor of real-time Firestore onSnapshot (useLocations)


    // LOADING STATE: Full-screen skeleton coverage
    if (loading) {
        return (
            <div className="space-y-6 animate-in fade-in duration-700">
                <div className="flex justify-between items-center mb-4">
                    <Skeleton className="h-10 w-64 rounded-xl" />
                    <Skeleton className="h-10 w-48 rounded-xl" />
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                    {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-32 rounded-3xl" />)}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
                    <div className="lg:col-span-8">
                        <Skeleton className="h-[520px] rounded-[32px]" />
                    </div>
                    <div className="lg:col-span-4 space-y-4">
                        <Skeleton className="h-8 w-40 rounded-lg" />
                        {[1, 2, 3].map(i => <Skeleton key={i} className="h-28 rounded-2xl" />)}
                    </div>
                </div>
            </div>
        );
    }


    return (
        <div className="relative space-y-6 pb-20 lg:pb-10 animate-in slide-in-from-bottom-2 duration-500">
            {/* Header / Search Row */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="hidden md:block">
                    <h1 className="text-2xl font-black tracking-tight text-gray-900 dark:text-white uppercase italic">Operations Center</h1>
                    <p className="text-[10px] font-bold text-gray-500 tracking-[0.2em] uppercase">National Capital Region Grid v2.4</p>
                </div>

                <div className="flex w-full md:w-auto gap-3">
                    <div className="relative flex-1 md:min-w-[340px] group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-red-600 transition-colors" />
                        <Input
                            placeholder="Search active agents or order IDs..."
                            className="pl-10 h-11 rounded-xl bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 focus:border-red-600 dark:focus:border-red-600 transition-all font-medium"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <Button variant="outline" size="icon" className="h-11 w-11 shrink-0 border-gray-200 dark:border-gray-800 hover:bg-red-50 dark:hover:bg-red-950/20">
                        <Filter size={20} className="text-gray-600 dark:text-gray-400" />
                    </Button>
                </div>
            </div>

            {/* Performance Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {stats.map((stat, i) => (

                    <StatCard
                        key={i}
                        {...stat}
                        icon={[ShoppingBag, Truck, Users, TrendingUp][i]}
                    />
                ))}
            </div>

            {/* Primary Display: Map + Personnel */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-8 group relative">
                    <MapView
                        locations={locations}
                        className="h-[520px] rounded-[32px] shadow-2xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800"
                    />

                    {/* Floating glass stat cards */}
                    <div className="absolute left-6 top-6 flex flex-col gap-4 z-30">
                        <div className="glass p-3 rounded-xl shadow-float">
                            <div className="text-xs text-muted-foreground uppercase font-semibold">Total Orders</div>
                            <div className="text-lg font-extrabold">{stats[0]?.value || '—'}</div>
                        </div>
                        <div className="glass p-3 rounded-xl shadow-float">
                            <div className="text-xs text-muted-foreground uppercase font-semibold">Active Deliveries</div>
                            <div className="text-lg font-extrabold">{locations.filter(l => l.status === 'online').length || 0}</div>
                        </div>
                        <div className="glass p-3 rounded-xl shadow-float">
                            <div className="text-xs text-muted-foreground uppercase font-semibold">Online Employees</div>
                            <div className="text-lg font-extrabold">{locations.filter(l => l.status === 'online').length || 0}</div>
                        </div>
                    </div>

                    {/* Floating Action Button */}
                    <button className="fixed right-8 bottom-8 z-40 h-14 w-14 rounded-full bg-primary text-white flex items-center justify-center shadow-float hover:scale-105 transition-transform">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                    </button>
                    
                </div>

                <div className="lg:col-span-4 flex flex-col space-y-5">
                    <div className="flex items-center justify-between px-2">
                        <h2 className="font-black text-xs uppercase tracking-[0.1em] text-gray-500">Live Field Units</h2>
                        <Button variant="ghost" size="sm" className="text-red-600 text-[10px] font-black uppercase tracking-widest hover:bg-red-50 dark:hover:bg-red-900/10">
                            See All <ArrowRight size={14} className="ml-1" />
                        </Button>
                    </div>

                    <div className="flex-1 overflow-y-auto space-y-4 pr-1 max-h-[60vh] lg:max-h-[calc(100vh-320px)] custom-scrollbar">
                        {loading ? (
                            [1, 2, 3].map(i => <Skeleton key={i} className="h-24 rounded-2xl" />)
                        ) : locations.length > 0 ? (
                            locations.map((emp) => (
                                <EmployeeCard
                                    key={emp.id}
                                    employee={{
                                        ...emp,
                                        status: emp.status === 'online' ? 'Online' : 'Offline'
                                    }}
                                    onViewProfile={() => console.log('🔍 Locating agent profile:', emp.id)}
                                />
                            ))
                        ) : (

                            <div className="p-12 text-center bg-gray-50 dark:bg-gray-900 rounded-[32px] border border-dashed border-gray-200 dark:border-gray-800">
                                <Users className="mx-auto h-12 w-12 text-gray-300 mb-4" />
                                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">No active units reported</p>
                            </div>
                        )}
                    </div>

                    {/* Operational Alert Channel */}
                    <div className="bg-gray-950 rounded-3xl p-5 text-white hover:ring-2 hover:ring-red-600 transition-all cursor-pointer group shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <AlertTriangle size={80} className="text-red-600" />
                        </div>
                        <div className="relative z-10 flex items-center justify-between">
                            <div className="space-y-1">
                                <p className="text-[10px] font-black text-red-500 uppercase tracking-[0.2em]">Priority Alpha</p>
                                <p className="text-sm font-bold tracking-tight">Weather advisory in Central Sector. Expect 15m delta.</p>
                            </div>
                            <div className="h-10 w-10 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-red-600 transition-all border border-white/10 shadow-lg">
                                <MapPin size={20} className="text-white" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};



export default Dashboard;
