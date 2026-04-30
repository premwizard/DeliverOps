import React from 'react';
import { Package, Clock, MapPin, ChevronRight } from 'lucide-react';
import { cn } from '../../utils/utils';

const OrderCard = ({ order = {}, onClick }) => {
    const {
        id = "ORD-000",
        timestamp = "Recent",
        status = "Pending",
        address = "Address not provided",
        customer = "Guest",
        amount = 0
    } = order;

    const statusColors = {
        'Pending': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-500',
        'Picked up': 'bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-500',
        'Delivered': 'bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-500',
        'Cancelled': 'bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-500',
    };

    return (
        <div
            onClick={onClick}
            className="bg-white dark:bg-gray-900 p-4 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm hover:border-red-500/30 transition-all cursor-pointer group"
        >
            <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-2">
                    <div className="p-2 bg-gray-50 dark:bg-gray-800 rounded-lg group-hover:bg-red-50 dark:group-hover:bg-red-900/10 transition-colors">
                        <Package size={18} className="text-red-600" />
                    </div>
                    <div>
                        <h5 className="font-black text-sm tracking-tight text-gray-900 dark:text-white uppercase">{id}</h5>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{timestamp}</p>
                    </div>
                </div>
                <span className={cn(
                    "px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.1em]",
                    statusColors[status] || "bg-gray-100 text-gray-700"
                )}>
                    {status}
                </span>
            </div>

            <div className="space-y-2 mb-4">
                <div className="flex gap-2">
                    <MapPin size={14} className="text-gray-400 shrink-0 mt-0.5" />
                    <p className="text-[11px] text-gray-600 dark:text-gray-400 font-bold leading-relaxed line-clamp-2">{address}</p>
                </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-gray-50 dark:border-gray-800">
                <div className="text-[10px] uppercase font-bold tracking-wider">
                    <span className="text-gray-400">Client:</span>
                    <span className="ml-1 text-gray-900 dark:text-white">{customer}</span>
                </div>
                <div className="text-sm font-black text-red-600">
                    ₹{amount}
                </div>
            </div>
        </div>
    );
};


export default OrderCard;
