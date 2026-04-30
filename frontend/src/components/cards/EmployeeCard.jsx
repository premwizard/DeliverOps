import React from 'react';
import { MoreVertical, Star, MapPin, Phone } from 'lucide-react';
import { cn } from '../../utils/utils';
import Button from '../common/Button';

const EmployeeCard = ({ employee = {}, onViewProfile }) => {
    const {
        name = "Unknown Personnel",
        id = "EMP-000",
        photo = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`,
        status = "Offline",
        deliveries = 0,
        rating = 0
    } = employee;

    const isOnline = status === 'Online';

    return (
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden hover:shadow-xl transition-all duration-300 group">
            <div className="p-4">
                <div className="flex items-center justify-between mb-4">
                    <div className="relative">
                        <img
                            src={photo}
                            alt={name}
                            className="w-14 h-14 rounded-full object-cover border-2 border-white dark:border-gray-800 shadow-sm"
                        />
                        <span className={cn(
                            "absolute bottom-0.5 right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-gray-900",
                            isOnline ? "bg-green-500" : "bg-gray-400"
                        )} />
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400">
                        <MoreVertical size={16} />
                    </Button>
                </div>

                <div className="space-y-1">
                    <h4 className="font-bold text-base truncate text-gray-900 dark:text-gray-100">{name}</h4>
                    <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest">{id}</p>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                    <div>
                        <p className="text-[10px] text-gray-400 uppercase font-black tracking-wider">Deliveries</p>
                        <p className="font-black text-sm tracking-tight text-gray-900 dark:text-white">{deliveries}</p>
                    </div>
                    <div>
                        <p className="text-[10px] text-gray-400 uppercase font-black tracking-wider">Rating</p>
                        <div className="flex items-center gap-1 font-black text-sm text-gray-900 dark:text-white">
                            <Star size={12} className="fill-yellow-400 text-yellow-400" />
                            {rating}
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800/50 p-2 flex gap-2">
                <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 bg-white dark:bg-gray-900 text-[10px] h-8 font-black uppercase tracking-wider border-gray-200 dark:border-gray-800"
                    onClick={() => onViewProfile && onViewProfile(employee)}
                >
                    View Profile
                </Button>
                <Button variant="primary" size="sm" className="h-8 w-8 p-0 shrink-0 bg-red-600 hover:bg-red-700">
                    <Phone size={14} className="text-white" />
                </Button>
            </div>
        </div>
    );
};


export default EmployeeCard;
