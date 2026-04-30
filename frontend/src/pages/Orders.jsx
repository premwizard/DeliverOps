import React, { useState, useEffect } from 'react';
import {
    ShoppingBag,
    Search,
    Plus,
    Filter,
    Package,
    Clock,
    MapPin,
    Phone,
    User,
    CreditCard,
    CheckCircle2,
    XCircle,
    Clock3,
    Truck
} from 'lucide-react';
import { mockOrders } from '../utils/mockData';
import { cn } from '../utils/utils';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Modal from '../components/common/Modal';
import OrderCard from '../components/cards/OrderCard';
import Skeleton from '../components/common/Skeleton';


const Orders = () => {
    const [isAdding, setIsAdding] = useState(false);
    const [filterStatus, setFilterStatus] = useState('All');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

    const activeOrders = mockOrders || [];

    const filteredOrders = filterStatus === 'All'
        ? activeOrders
        : activeOrders.filter(o => o.status === filterStatus);

    const statusOptions = ['All', 'Pending', 'Picked up', 'Delivered', 'Cancelled'];

    if (isLoading) {
        return (
            <div className="space-y-6 animate-in fade-in duration-500">
                <div className="flex justify-between items-center">
                    <Skeleton className="h-10 w-48" />
                    <Skeleton className="h-10 w-32" />
                </div>
                <div className="bg-card p-4 rounded-2xl border border-border space-y-4">
                    <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map(i => <Skeleton key={i} className="h-8 w-20 rounded-xl" />)}
                    </div>
                    <Skeleton className="h-11 w-full rounded-xl" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(i => <Skeleton key={i} className="h-48 rounded-2xl" />)}
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6 pb-20 min-h-screen">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-red-600 text-white rounded-xl shadow-lg shadow-red-500/20">
                        <Package size={20} />
                    </div>
                    <div>
                        <h1 className="text-2xl font-black tracking-tight text-gray-900 dark:text-white">Order Control</h1>
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Global Dispatch Management</p>
                    </div>
                </div>

                <div className="flex gap-2 w-full md:w-auto">
                    <Button className="flex-1 md:flex-none gap-2 rounded-xl bg-red-600 hover:bg-red-700 shadow-xl shadow-red-500/20 text-white font-black uppercase text-xs tracking-wider" onClick={() => setIsAdding(true)}>
                        <Plus size={18} />
                        <span>Launch New Dispatch</span>
                    </Button>
                </div>
            </div>

            {/* Filters & Status Chips */}
            <div className="bg-white dark:bg-gray-900 p-4 rounded-2xl border border-gray-100 dark:border-gray-800 space-y-4 shadow-sm">
                <div className="flex flex-wrap gap-2">
                    {statusOptions.map(status => (
                        <button
                            key={status}
                            onClick={() => setFilterStatus(status)}
                            className={cn(
                                "px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                                filterStatus === status
                                    ? "bg-red-600 text-white shadow-lg shadow-red-500/30 scale-105"
                                    : "bg-gray-50 dark:bg-gray-800 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700"
                            )}
                        >
                            {status}
                        </button>

                    ))}
                </div>

                <div className="flex flex-col md:flex-row gap-3">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input placeholder="Search system for ID, Phone or Customer..." className="pl-10 h-11 bg-gray-50 dark:bg-gray-800 border-0 rounded-xl" />
                    </div>
                    <Button variant="outline" className="h-11 border-gray-200 dark:border-gray-800 gap-2 font-black text-xs uppercase tracking-widest text-gray-600 dark:text-gray-400">
                        <Filter size={16} /> Advanced Filter
                    </Button>
                </div>
            </div>

            {/* Orders Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredOrders.length > 0 ? (
                    filteredOrders.map(order => (
                        <OrderCard key={order.id} order={order} onClick={() => { }} />
                    ))
                ) : (
                    <div className="col-span-full py-20 flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-3xl">
                        <Package className="w-16 h-16 text-gray-300 mb-4" />
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">Zero Active Deliveries</h3>
                        <p className="text-sm text-gray-500 mt-1">No orders found matching the current status filter.</p>
                        <Button variant="outline" className="mt-6 rounded-xl" onClick={() => setFilterStatus('All')}>Clear Filters</Button>
                    </div>
                )}
            </div>


            {/* New Order Modal */}
            <Modal
                isOpen={isAdding}
                onClose={() => setIsAdding(false)}
                title="Dispatch New Order"
                className="max-w-xl"
                footer={
                    <>
                        <Button variant="outline" onClick={() => setIsAdding(false)}>Save Draft</Button>
                        <Button variant="primary">Launch Dispatch</Button>
                    </>
                }
            >
                <div className="space-y-6">
                    <div className="space-y-4">
                        <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Customer Intelligence</h4>
                        <div className="grid grid-cols-2 gap-4">
                            <Input label="Customer Name" placeholder="Full legal name" />
                            <Input label="Phone Number" placeholder="+91" />
                        </div>
                        <Input label="Drop Address" placeholder="Door no, Street, Landmark" />
                        <div className="grid grid-cols-2 gap-4">
                            <Input label="Area / Cluster" placeholder="e.g. Gurugram Sec 45" />
                            <Input label="Order Value (₹)" type="number" placeholder="0.00" />
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Dispatch Logic</h4>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Payment Type</label>
                                <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                                    <option>Cash on Delivery (COD)</option>
                                    <option>Prepaid (Digital)</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Assignment</label>
                                <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                                    <option>Auto (Optimized)</option>
                                    <option>Manual Pick</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-accent-blue/5 rounded-2xl border border-accent-blue/10 flex gap-4">
                        <Clock className="text-accent-blue mt-1 shrink-0" size={20} />
                        <div>
                            <p className="text-sm font-bold text-accent-blue">Delivery Guarantee</p>
                            <p className="text-xs text-slate-500 mt-1">Order will be flagged as EXPIRED if not picked within 15 minutes of launch.</p>
                        </div>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default Orders;
