import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { cn } from '../../utils/utils';

const StatCard = ({ label = "Statistic", value = "0", change = "0%", trend = "up", icon: Icon }) => {
    return (
        <div className="bg-white dark:bg-gray-900 p-5 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-all duration-200 group">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-xs font-bold text-gray-500 dark:text-gray-400 mb-1 uppercase tracking-wider">{label}</p>
                    <h3 className="text-2xl font-black tracking-tight text-gray-900 dark:text-white">{value}</h3>
                    <div className={cn(
                        "flex items-center gap-1 text-[10px] font-black mt-3 px-2 py-0.5 rounded-full w-fit uppercase",
                        trend === 'up' ? "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400" : "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400"
                    )}>
                        {trend === 'up' ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                        {change}
                    </div>
                </div>
                {Icon && (
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl group-hover:bg-red-50 dark:group-hover:bg-red-900/10 transition-colors">
                        <Icon className="text-red-600 w-5 h-5" />
                    </div>
                )}
            </div>
        </div>
    );
};


export default StatCard;
