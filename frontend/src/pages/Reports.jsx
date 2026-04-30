import React, { useState } from 'react';
import { FileText, Download, FileSpreadsheet, File as FilePdf, Calendar } from 'lucide-react';
import { cn } from '../utils/utils';
import Button from '../components/common/Button';


const Reports = () => {
    const [activeTab, setActiveTab] = useState('Daily');
    const tabs = ['Daily', 'Weekly', 'Monthly'];

    return (
        <div className="space-y-6 pb-20">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-red-600 text-white rounded-xl shadow-lg shadow-red-500/20">
                        <FileText size={20} />
                    </div>
                    <div>
                        <h1 className="text-2xl font-black tracking-tight text-gray-900 dark:text-white uppercase italic">Intelligence Hub</h1>
                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none">Strategic Operational Audit</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" className="gap-2 rounded-xl text-[10px] font-black uppercase tracking-widest border-gray-200 dark:border-gray-800 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all">
                        <FilePdf size={16} className="text-red-500" /> Export PDF
                    </Button>
                    <Button variant="outline" className="gap-2 rounded-xl text-[10px] font-black uppercase tracking-widest border-gray-200 dark:border-gray-800 hover:bg-green-50 dark:hover:bg-green-950/20 transition-all">
                        <FileSpreadsheet size={16} className="text-green-600" /> Export CSV
                    </Button>

                </div>
            </div>

            <div className="flex gap-1 bg-gray-100 dark:bg-gray-900 p-1 rounded-xl w-fit">
                {tabs.map(t => (
                    <button
                        key={t}
                        onClick={() => setActiveTab(t)}
                        className={cn(
                            "px-6 py-2 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all",
                            activeTab === t
                                ? "bg-white dark:bg-gray-800 text-red-600 shadow-sm"
                                : "text-gray-500 hover:text-gray-900 dark:hover:text-white"
                        )}
                    >
                        {t} Insights
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Total Volume', value: '4,284', trend: '+12%', color: 'border-red-600/20' },
                    { label: 'Completion Rate', value: '98.2%', trend: '+0.4%', color: 'border-green-600/20' },
                    { label: 'Average Pay', value: '₹42,000', trend: '+5%', color: 'border-blue-600/20' },
                    { label: 'Fuel Recovery', value: '₹12,400', trend: '-2%', color: 'border-purple-600/20' },
                ].map((stat, i) => (
                    <div key={i} className={cn("bg-white dark:bg-gray-950 p-6 rounded-[32px] border shadow-sm transition-all hover:shadow-xl", stat.color)}>
                        <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">{stat.label}</p>
                        <h3 className="text-3xl font-black italic tracking-tighter text-gray-900 dark:text-white">{stat.value}</h3>
                        <p className={cn(
                            "text-[10px] font-black mt-2 inline-flex items-center px-2 py-0.5 rounded-full uppercase tracking-widest",
                            stat.trend.startsWith('+') ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
                        )}>
                            {stat.trend} <span className="ml-1 opacity-50 font-medium">DELTA</span>
                        </p>
                    </div>
                ))}
            </div>

            <div className="bg-white dark:bg-gray-950 rounded-[40px] border border-gray-100 dark:border-gray-800 overflow-hidden shadow-2xl">
                <div className="px-8 py-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-gray-50/50 dark:bg-gray-900/50">
                    <div>
                        <h4 className="font-black text-sm uppercase italic tracking-tight">Audit Log: Operational Sequence</h4>
                        <p className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Real-time ledger transparency</p>
                    </div>
                    <Button variant="ghost" size="sm" className="h-9 px-4 rounded-xl text-[10px] font-black uppercase tracking-widest gap-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all border border-red-600/10">
                        <Calendar size={14} /> Filter Archives
                    </Button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-800">
                                <th className="px-8 py-5 font-black uppercase text-[10px] tracking-widest text-gray-400">Sequence</th>
                                <th className="px-8 py-5 font-black uppercase text-[10px] tracking-widest text-gray-400">Cluster Node</th>
                                <th className="px-8 py-5 font-black uppercase text-[10px] tracking-widest text-gray-400">Class</th>
                                <th className="px-8 py-5 font-black uppercase text-[10px] tracking-widest text-gray-400">Operational Integrity</th>
                                <th className="px-8 py-5 font-black uppercase text-[10px] tracking-widest text-gray-400 text-right">Value Delta</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                            {[1, 2, 3, 4, 5].map(i => (
                                <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-all cursor-pointer group">
                                    <td className="px-8 py-5 font-black text-gray-900 dark:text-white italic">#REP-00{i}</td>
                                    <td className="px-8 py-5 text-gray-600 dark:text-gray-400 font-bold">Sector {i} Logistics HUB</td>
                                    <td className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400 group-hover:text-red-600 transition-colors">Operational Audit</td>
                                    <td className="px-8 py-5">
                                        <span className="bg-green-500/10 text-green-500 border border-green-500/20 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest shadow-sm">Verified</span>
                                    </td>
                                    <td className="px-8 py-5 text-right font-black italic text-gray-900 dark:text-white">₹{(i * 1200).toLocaleString()}.00</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};


export default Reports;
