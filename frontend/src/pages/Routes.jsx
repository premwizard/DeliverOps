import React from 'react';
import { Map as MapIcon, Plus, Search, Filter } from 'lucide-react';
import Button from '../components/common/Button';
import Input from '../components/common/Input';

const Routes = () => {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary text-white rounded-xl">
                        <MapIcon size={20} />
                    </div>
                    <div>
                        <h1 className="text-2xl font-extrabold tracking-tight">Route Optimization</h1>
                        <p className="text-sm text-muted-foreground">Define delivery zones and pick-up clusters</p>
                    </div>
                </div>
                <Button className="gap-2 rounded-xl">
                    <Plus size={18} /> Define New Area
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4].map(i => (
                    <div key={i} className="bg-card p-6 rounded-2xl border border-border hover:shadow-lg transition-all">
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="font-bold text-lg">Zone {i * 10} - North Sector</h3>
                            <span className="bg-accent-green/10 text-accent-green text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Active</span>
                        </div>
                        <div className="space-y-3 mb-6">
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Deliveries Today</span>
                                <span className="font-bold">142</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Active Riders</span>
                                <span className="font-bold text-accent-blue">8</span>
                            </div>
                        </div>
                        <Button variant="outline" className="w-full text-xs font-bold rounded-xl border-slate-200">Modify Geofence</Button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Routes;
