import React, { useState, useEffect } from 'react';
import { LocateFixed, RefreshCw, Send, History, AlertCircle } from 'lucide-react';
import MapView from '../components/map/MapView';
import Button from '../components/common/Button';
import Skeleton from '../components/common/Skeleton';
import { useLocations } from '../hooks/useLocations';
import { cn } from '../utils/utils';

const LiveTracking = () => {
    const { locations, loading, error } = useLocations();
    const [selectedAgent, setSelectedAgent] = useState(null);

    // Auto-select first online agent if none selected
    useEffect(() => {
        if (!selectedAgent && locations.length > 0) {
            const online = locations.find(l => l.status === 'online');
            if (online) setSelectedAgent(online);
        }
    }, [locations]);

    if (error) {
        return (
            <div className="h-[60vh] flex flex-col items-center justify-center text-center p-8 bg-red-50 dark:bg-red-950/10 rounded-[40px] border-2 border-dashed border-red-200">
                <AlertCircle size={48} className="text-red-600 mb-4" />
                <h2 className="text-xl font-black uppercase italic tracking-tight">Satellite Link Failure</h2>
                <p className="text-sm text-gray-500 mt-2 max-w-sm">Unable to establish connection with the GPS telemetry cluster. Check network protocols.</p>
                <Button variant="danger" className="mt-6 rounded-xl font-black uppercase text-xs tracking-widest px-8" onClick={() => window.location.reload()}>
                    Reset Signal
                </Button>
            </div>
        );
    }

    return (
        <div className="h-[calc(100vh-10rem)] flex flex-col gap-6 pb-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-red-600 text-white rounded-xl shadow-lg shadow-red-500/20">
                        <LocateFixed size={20} />
                    </div>
                    <div>
                        <h1 className="text-2xl font-black tracking-tight text-gray-900 dark:text-white uppercase italic leading-none">Global GPS Grid</h1>
                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1">Satellite Telemetry Active</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="gap-2 text-[10px] font-black uppercase tracking-widest rounded-xl border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900">
                        <History size={14} /> Replay
                    </Button>
                    <Button variant="primary" size="sm" className="gap-2 text-[10px] font-black uppercase tracking-widest rounded-xl bg-red-600 hover:bg-red-700 text-white border-0 shadow-lg shadow-red-500/20 px-4">
                        <RefreshCw size={14} /> Sync Feed
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 min-h-0">
                <div className="lg:col-span-3 flex flex-col gap-4">
                    <div className="flex items-center justify-between px-1">
                        <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Active Nodes</h3>
                        <span className="bg-green-500/10 text-green-500 text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest border border-green-500/20">
                            {locations.filter(e => e.status === 'online').length} ONLINE
                        </span>
                    </div>

                    <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
                        {loading ? (
                            [1, 2, 3].map(i => <Skeleton key={i} className="h-20 rounded-3xl" />)
                        ) : locations.length > 0 ? (
                            locations.map(emp => (
                                <div
                                    key={emp.id}
                                    onClick={() => setSelectedAgent(emp)}
                                    className={cn(
                                        "p-4 rounded-3xl border-2 transition-all cursor-pointer group",
                                        selectedAgent?.id === emp.id
                                            ? "bg-gray-950 text-white border-red-600 shadow-2xl scale-[1.02] translate-x-1"
                                            : "bg-white dark:bg-gray-950 border-gray-100 dark:border-gray-800 hover:border-red-600/30"
                                    )}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="relative">
                                            <div className={cn(
                                                "w-10 h-10 rounded-full flex items-center justify-center text-white font-black text-xs uppercase italic",
                                                emp.status === 'online' ? "bg-red-600" : "bg-gray-700"
                                            )}>
                                                {emp.name?.substring(0, 2) || 'U'}
                                            </div>
                                            <div className={cn(
                                                "absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white dark:border-gray-950",
                                                emp.status === 'online' ? "bg-green-500 animate-pulse" : "bg-gray-400"
                                            )} />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className={cn("text-xs font-black uppercase tracking-tight truncate", selectedAgent?.id === emp.id ? "text-white" : "text-gray-900 dark:text-white")}>
                                                {emp.name || 'Anonymous Agent'}
                                            </p>
                                            <p className={cn("text-[9px] font-bold uppercase tracking-widest", selectedAgent?.id === emp.id ? "text-gray-400" : "text-gray-500")}>
                                                ID: {emp.employeeId || emp.id}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="p-8 text-center bg-gray-50 dark:bg-gray-900 rounded-3xl border border-dashed border-gray-200">
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">No active units reported</p>
                            </div>
                        )}
                    </div>
                </div>

                <div className="lg:col-span-9 relative group">
                    <MapView
                        locations={locations}
                        focusLocation={selectedAgent ? { lat: parseFloat(selectedAgent.lat), lng: parseFloat(selectedAgent.lng) } : null}
                        className="h-full rounded-[40px] shadow-2xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800"
                    />

                    {selectedAgent && (
                        <div className="absolute bottom-8 left-8 right-8 lg:left-1/2 lg:-translate-x-1/2 lg:w-[480px] animate-in slide-in-from-bottom-6 duration-500">
                            <div className="bg-gray-950/95 backdrop-blur-2xl border border-white/10 p-5 rounded-[32px] shadow-3xl ring-1 ring-white/20 flex items-center justify-between">
                                <div className="flex items-center gap-5">
                                    <div className="h-14 w-14 bg-red-600 rounded-[20px] flex items-center justify-center shadow-lg shadow-red-500/20">
                                        <LocateFixed className="text-white" size={24} />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-white font-black text-sm uppercase italic tracking-tight truncate">Active Trace: {selectedAgent.name || 'Unit'}</p>
                                        <div className="flex items-center gap-3 mt-1.5 font-bold uppercase tracking-[0.1em] text-[9px]">
                                            <span className="text-green-500">LAT: {parseFloat(selectedAgent.lat).toFixed(4)}</span>
                                            <span className="text-gray-400">•</span>
                                            <span className="text-blue-400">LNG: {parseFloat(selectedAgent.lng).toFixed(4)}</span>
                                        </div>
                                    </div>
                                </div>
                                <Button size="icon" className="bg-white/10 hover:bg-red-600 text-white border-0 transition-all duration-300 rounded-2xl h-12 w-12 group-hover:scale-105 shrink-0">
                                    <Send size={20} className="fill-current" />
                                </Button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LiveTracking;

