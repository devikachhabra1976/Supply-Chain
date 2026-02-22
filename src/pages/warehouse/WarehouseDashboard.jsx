import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
    Package, AlertTriangle, Truck, CheckCircle,
    ArrowRight, TrendingUp, ClipboardList
} from 'lucide-react';
import { useWarehouse } from '../../context/WarehouseContext';

const statusColors = {
    Pending: 'bg-amber-100 text-amber-700 border border-amber-200',
    Approved: 'bg-blue-100 text-blue-700 border border-blue-200',
    Dispatched: 'bg-indigo-100 text-indigo-700 border border-indigo-200',
    Delivered: 'bg-emerald-100 text-emerald-700 border border-emerald-200',
};

const WarehouseDashboard = () => {
    const { products, orders, profile } = useWarehouse();

    const stats = useMemo(() => {
        const totalStock = products.reduce((s, p) => s + p.stock, 0);
        const lowStockItems = products.filter(p => p.stock > 0 && p.stock < p.reorderLevel).length;
        const outOfStock = products.filter(p => p.stock === 0).length;
        const pendingOrders = orders.filter(o => o.status === 'Pending' || o.status === 'Approved').length;
        const today = new Date().toISOString().split('T')[0];
        const dispatchedToday = orders.filter(o => o.status === 'Dispatched' && o.date === today).length;
        return { totalStock, lowStockItems, outOfStock, pendingOrders, dispatchedToday };
    }, [products, orders]);

    const lowStockProducts = products.filter(p => p.stock < p.reorderLevel);
    const recentActivity = orders.slice(0, 6);

    const cards = [
        {
            label: 'Total Units in Stock',
            value: stats.totalStock.toLocaleString('en-IN'),
            icon: <Package size={22} />,
            bg: 'bg-indigo-50', iconColor: 'text-indigo-600',
            gradient: 'from-indigo-500 to-blue-500',
        },
        {
            label: 'Low Stock Items',
            value: stats.lowStockItems,
            icon: <AlertTriangle size={22} />,
            bg: 'bg-amber-50', iconColor: 'text-amber-600',
            gradient: 'from-amber-500 to-orange-500',
        },
        {
            label: 'Pending Dispatch',
            value: stats.pendingOrders,
            icon: <ClipboardList size={22} />,
            bg: 'bg-blue-50', iconColor: 'text-blue-600',
            gradient: 'from-blue-500 to-cyan-500',
        },
        {
            label: 'Dispatched Today',
            value: stats.dispatchedToday,
            icon: <Truck size={22} />,
            bg: 'bg-emerald-50', iconColor: 'text-emerald-600',
            gradient: 'from-emerald-500 to-green-500',
        },
    ];

    return (
        <div className="space-y-8">
            {/* Welcome Banner */}
            <div className="bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-xl shadow-indigo-500/20 relative overflow-hidden">
                <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full" />
                <div className="absolute -right-5 bottom-0 w-24 h-24 bg-white/5 rounded-full" />
                <div className="relative z-10">
                    <p className="text-indigo-100 text-sm font-medium mb-1">Welcome back 👋</p>
                    <h1 className="text-2xl md:text-3xl font-bold">{profile?.name || 'Warehouse Manager'}</h1>
                    <p className="text-indigo-200 text-sm mt-2">
                        {profile?.location} &nbsp;·&nbsp; {profile?.warehouseId}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                        <Link to="/warehouse/inventory"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-white text-indigo-700 font-semibold rounded-xl text-sm hover:bg-indigo-50 transition-colors shadow-sm">
                            <Package size={16} /> Manage Inventory
                        </Link>
                        <Link to="/warehouse/orders"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 text-white font-semibold rounded-xl text-sm hover:bg-white/30 transition-colors">
                            <TrendingUp size={16} /> Dispatch Orders
                        </Link>
                    </div>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {cards.map((card, i) => (
                    <div key={i} className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-xl ${card.bg}`}>
                                <span className={card.iconColor}>{card.icon}</span>
                            </div>
                            <span className={`text-xs font-bold px-2.5 py-1 rounded-full bg-gradient-to-r ${card.gradient} text-white`}>Live</span>
                        </div>
                        <p className="text-gray-500 text-sm font-medium">{card.label}</p>
                        <p className="text-2xl font-bold text-gray-800 mt-1">{card.value}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Dispatch Activity */}
                <div className="lg:col-span-2 bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                        <h3 className="text-base font-bold text-gray-800 flex items-center gap-2">
                            <Truck size={18} className="text-indigo-500" /> Recent Dispatch Activity
                        </h3>
                        <Link to="/warehouse/orders" className="text-sm text-indigo-600 font-semibold flex items-center gap-1 hover:underline">
                            View all <ArrowRight size={14} />
                        </Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="bg-gray-50/80">
                                    {['Order ID', 'Dealer', 'Product', 'Qty', 'Date', 'Status'].map(h => (
                                        <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {recentActivity.map(o => (
                                    <tr key={o.id} className="hover:bg-gray-50/80 transition-colors">
                                        <td className="px-5 py-3.5 font-mono text-xs font-bold text-gray-500">{o.id}</td>
                                        <td className="px-5 py-3.5 font-medium text-gray-800 text-xs">{o.dealer}</td>
                                        <td className="px-5 py-3.5 text-gray-700 text-xs">{o.product}</td>
                                        <td className="px-5 py-3.5 text-gray-600 text-xs">{o.qty}</td>
                                        <td className="px-5 py-3.5 text-gray-400 text-xs">{o.date}</td>
                                        <td className="px-5 py-3.5">
                                            <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-semibold ${statusColors[o.status] || 'bg-gray-100 text-gray-600'}`}>
                                                {o.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Low Stock Alerts */}
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                        <h3 className="text-base font-bold text-gray-800 flex items-center gap-2">
                            <AlertTriangle size={18} className="text-amber-500" /> Low Stock Alerts
                        </h3>
                        <Link to="/warehouse/inventory" className="text-sm text-indigo-600 font-semibold flex items-center gap-1 hover:underline">
                            Manage <ArrowRight size={14} />
                        </Link>
                    </div>

                    {lowStockProducts.length === 0 ? (
                        <div className="p-8 text-center">
                            <CheckCircle size={36} className="text-emerald-300 mx-auto mb-3" />
                            <p className="text-gray-400 font-medium text-sm">All stock levels are healthy!</p>
                        </div>
                    ) : (
                        <div className="p-4 space-y-3">
                            {lowStockProducts.map(p => {
                                const pct = p.reorderLevel > 0 ? Math.min(100, (p.stock / p.reorderLevel) * 100) : 100;
                                const isOut = p.stock === 0;
                                return (
                                    <div key={p.id} className={`p-3 rounded-xl border ${isOut ? 'bg-red-50 border-red-100' : 'bg-amber-50 border-amber-100'}`}>
                                        <div className="flex justify-between items-center mb-1.5">
                                            <p className="text-sm font-semibold text-gray-800">{p.name}</p>
                                            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${isOut ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>
                                                {isOut ? 'Out' : 'Low'}
                                            </span>
                                        </div>
                                        <div className="flex justify-between text-xs text-gray-500 mb-2">
                                            <span>{p.stock} units</span>
                                            <span>Reorder: {p.reorderLevel}</span>
                                        </div>
                                        <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full rounded-full transition-all ${isOut ? 'bg-red-500' : 'bg-amber-400'}`}
                                                style={{ width: `${pct}%` }}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default WarehouseDashboard;
