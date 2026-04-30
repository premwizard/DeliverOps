import React, { useState, useEffect } from 'react';
import {
    Users,
    Search,
    Plus,
    Filter,
    MapPin,
    Star,
    Calendar,
    IndianRupee,
    ChevronRight,
    ShieldCheck,
    Ban,
    ExternalLink,
    TrendingUp,
    ShoppingBag
} from 'lucide-react';
import { mockEmployees } from '../utils/mockData';
import { cn } from '../utils/utils';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Modal from '../components/common/Modal';
import Skeleton from '../components/common/Skeleton';


const Employees = () => {
    const [selectedEmp, setSelectedEmp] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        // Simulate initial data fetch
        const timer = setTimeout(() => setIsLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

    const filteredEmployees = mockEmployees.filter(emp =>
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (isLoading) {
        return (
            <div className="space-y-6 animate-in fade-in duration-500">
                <div className="flex justify-between items-center">
                    <Skeleton className="h-10 w-48 rounded-xl" />
                    <Skeleton className="h-10 w-32 rounded-xl" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className="space-y-4">
                            <Skeleton className="h-48 rounded-2xl" />
                            <Skeleton className="h-6 w-3/4" />
                            <Skeleton className="h-4 w-1/2" />
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6 pb-20">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-red-600 text-white rounded-xl shadow-lg shadow-red-500/20">
                        <Users size={20} />
                    </div>
                    <div>
                        <h1 className="text-2xl font-black tracking-tight text-gray-900 dark:text-white uppercase italic">Fleet Command</h1>
                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Managing {mockEmployees.length} Registered Units</p>
                    </div>
                </div>

                <div className="flex gap-2 w-full md:w-auto">
                    <Button className="flex-1 md:flex-none gap-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black uppercase text-xs tracking-wider">
                        <Plus size={18} />
                        <span>Onboard Unit</span>
                    </Button>
                </div>
            </div>

            {/* Toolbar */}
            <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1 group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-red-600 transition-colors" />
                    <Input
                        placeholder="Search system by node ID or agent name..."
                        className="pl-10 h-11 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 rounded-xl"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex gap-1 bg-gray-100 dark:bg-gray-900 p-1 rounded-xl w-fit">
                    {['All Units', 'Active', 'Offline'].map((tab) => (
                        <button
                            key={tab}
                            className={cn(
                                "px-4 py-2 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all",
                                tab === 'All Units' ? "bg-white dark:bg-gray-800 text-red-600 shadow-sm" : "text-gray-500 hover:text-gray-900 dark:hover:text-white"
                            )}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            {filteredEmployees.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredEmployees.map((emp) => (
                        <div key={emp.id} className="bg-white dark:bg-gray-950 rounded-[32px] border border-gray-100 dark:border-gray-800 overflow-hidden hover:shadow-2xl transition-all duration-500 group relative">
                            <div className="h-24 bg-gray-50 dark:bg-gray-900/50 relative">
                                <div className="absolute -bottom-10 left-6">
                                    <div className="relative">
                                        <img src={emp.photo} className="w-20 h-20 rounded-3xl border-4 border-white dark:border-gray-950 object-cover shadow-2xl" alt={emp.name} />
                                        <div className={cn(
                                            "absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-4 border-white dark:border-gray-950 shadow-lg",
                                            emp.status === 'Online' ? "bg-green-500" : "bg-gray-400"
                                        )} />
                                    </div>
                                </div>
                                <div className="absolute top-4 right-6">
                                    <span className={cn(
                                        "px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.1em] border backdrop-blur-md",
                                        emp.status === 'Online'
                                            ? "bg-green-500/10 text-green-500 border-green-500/20"
                                            : "bg-gray-500/10 text-gray-500 border-gray-500/20"
                                    )}>
                                        {emp.status}
                                    </span>
                                </div>
                            </div>

                            <div className="pt-12 p-6">
                                <h3 className="font-black text-xl tracking-tight text-gray-900 dark:text-white group-hover:text-red-600 transition-colors uppercase italic">{emp.name}</h3>
                                <p className="text-[10px] text-gray-400 font-black uppercase tracking-[0.2em] mt-1">{emp.id} • {emp.role}</p>

                                <div className="grid grid-cols-2 gap-4 mt-8 pb-6 border-b border-gray-100 dark:border-gray-800">
                                    <div className="space-y-1">
                                        <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest">Reliability</p>
                                        <div className="flex items-center gap-1 font-black text-sm">
                                            <Star size={14} className="fill-red-600 text-red-600" />
                                            <span>{emp.rating}</span>
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest">Ops Delta</p>
                                        <p className="font-black text-sm uppercase italic">Stable</p>
                                    </div>
                                </div>

                                <div className="flex gap-3 mt-6">
                                    <Button
                                        variant="primary"
                                        className="flex-1 h-11 text-[10px] font-black uppercase tracking-widest rounded-2xl bg-gray-950 hover:bg-red-600 text-white border-0 transition-all"
                                        onClick={() => setSelectedEmp(emp)}
                                    >
                                        Inspect Desk
                                    </Button>
                                    <Button variant="outline" size="icon" className="h-11 w-11 shrink-0 rounded-2xl border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900 transition-all">
                                        <ShieldCheck size={20} className="text-gray-400 group-hover:text-red-600 transition-colors" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="py-24 text-center bg-gray-50 dark:bg-gray-900 rounded-[40px] border-2 border-dashed border-gray-200 dark:border-gray-800">
                    <Users className="mx-auto h-16 w-16 text-gray-300 mb-6" />
                    <h3 className="text-2xl font-black text-gray-900 dark:text-white uppercase tracking-tight italic">No Active Nodes Located</h3>
                    <p className="text-sm text-gray-500 mt-2 font-medium">Try refining your search signature or check filter clusters.</p>
                    <Button
                        variant="outline"
                        className="mt-8 rounded-full font-black uppercase text-[10px] tracking-widest border-red-600/20 text-red-600"
                        onClick={() => setSearchTerm('')}
                    >
                        Reset Signal
                    </Button>
                </div>
            )}

            {/* Profile Modal */}
            <Modal
                isOpen={!!selectedEmp}
                onClose={() => setSelectedEmp(null)}
                title="Node Inspection Report"
                className="max-w-2xl rounded-[32px] overflow-hidden border-0 shadow-3xl"
                footer={
                    <>
                        <Button variant="danger" className="h-12 px-6 gap-2 bg-red-600/10 text-red-600 hover:bg-red-600 hover:text-white transition-all border-0 font-black uppercase text-[10px] tracking-widest rounded-2xl">
                            <Ban size={16} /> Deactivate Link
                        </Button>
                        <Button variant="primary" className="h-12 px-8 gap-2 bg-gray-950 hover:bg-red-600 text-white border-0 font-black uppercase text-[10px] tracking-widest rounded-2xl">
                            <ExternalLink size={16} /> Edit Profile
                        </Button>
                    </>
                }
            >
                {selectedEmp && (
                    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
                        <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                            <img src={selectedEmp.photo} className="w-32 h-32 rounded-[40px] object-cover shadow-2xl ring-8 ring-gray-100 dark:ring-gray-900" alt="" />
                            <div className="flex-1 text-center md:text-left">
                                <h2 className="text-4xl font-black tracking-tight text-gray-900 dark:text-white uppercase italic">{selectedEmp.name}</h2>
                                <p className="text-gray-400 font-black text-xs mt-2 uppercase tracking-[0.3em]">{selectedEmp.id} • {selectedEmp.role}</p>
                                <div className="flex justify-center md:justify-start gap-4 mt-6">
                                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest bg-gray-100 dark:bg-gray-900 px-4 py-2 rounded-full">
                                        <Star size={14} className="text-red-600 fill-red-600" />
                                        {selectedEmp.rating} Reliability
                                    </div>
                                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest bg-green-500/10 text-green-500 px-4 py-2 rounded-full">
                                        <ShieldCheck size={14} />
                                        Verified Node
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                            <div className="bg-gray-50 dark:bg-gray-900/50 p-6 rounded-[32px] border border-gray-100 dark:border-gray-800 hover:border-red-600/30 transition-colors group">
                                <IndianRupee size={24} className="text-red-600 mb-3 group-hover:scale-110 transition-transform" />
                                <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest">Earnings</p>
                                <p className="text-2xl font-black italic mt-1">₹{selectedEmp.earnings.toLocaleString()}</p>
                            </div>
                            <div className="bg-gray-50 dark:bg-gray-900/50 p-6 rounded-[32px] border border-gray-100 dark:border-gray-800 hover:border-blue-600/30 transition-colors group">
                                <Calendar size={24} className="text-blue-600 mb-3 group-hover:scale-110 transition-transform" />
                                <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest">Dispatches</p>
                                <p className="text-2xl font-black italic mt-1">{selectedEmp.deliveries}</p>
                            </div>
                            <div className="bg-gray-50 dark:bg-gray-900/50 p-6 rounded-[32px] border border-gray-100 dark:border-gray-800 hover:border-purple-600/30 transition-colors group">
                                <TrendingUp size={24} className="text-purple-600 mb-3 group-hover:scale-110 transition-transform" />
                                <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest">Incentive</p>
                                <p className="text-2xl font-black italic mt-1">₹{selectedEmp.incentives.toLocaleString()}</p>
                            </div>
                        </div>

                        <div className="space-y-5">
                            <h4 className="font-black text-[10px] uppercase tracking-[0.2em] text-gray-400 px-2 italic">Historical Telemetry</h4>
                            <div className="space-y-3">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="flex items-center justify-between p-5 bg-white dark:bg-gray-950 border border-gray-100 dark:border-gray-800 rounded-3xl hover:border-red-600/20 transition-all hover:translate-x-1">
                                        <div className="flex items-center gap-5">
                                            <div className="h-10 w-10 bg-gray-50 dark:bg-gray-900 rounded-2xl flex items-center justify-center text-gray-400">
                                                <ShoppingBag size={20} />
                                            </div>
                                            <div>
                                                <p className="font-black text-sm uppercase tracking-tight">Sequence ORD-90{i}2</p>
                                                <p className="text-[10px] text-gray-400 font-bold uppercase mt-0.5">Vector: Sector 45 → Green Valley • 4.5km</p>
                                            </div>
                                        </div>
                                        <div className="p-2 rounded-xl bg-gray-50 dark:bg-gray-900">
                                            <ChevronRight size={18} className="text-gray-400" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default Employees;

