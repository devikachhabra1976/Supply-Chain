import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Clock, CheckCircle, DollarSign, TrendingUp, Package, ArrowRight } from 'lucide-react';
import { useDealerOrders } from '../../context/DealerOrdersContext';

const statusColors = {
    Pending: 'bg-amber-100 text-amber-700 border border-amber-200',
    Dispatched: 'bg-blue-100 text-blue-700 border border-blue-200',
    Delivered: 'bg-emerald-100 text-emerald-700 border border-emerald-200',
};

const DealerDashboard = () => {
    const { orders } = useDealerOrders();

    const user = (() => {
        try { return JSON.parse(localStorage.getItem('loggedInUser')) || {}; } catch { return {}; }
    })();

    const dealerName = user.fullName || user.email?.split('@')[0] || 'Dealer';

    const stats = useMemo(() => {
        const totalOrders = orders.length;
        const pendingOrders = orders.filter(o => o.status === 'Pending').length;
        const completedOrders = orders.filter(o => o.status === 'Delivered').length;
        const totalAmount = orders.reduce((sum, o) => sum + o.totalAmount, 0);
        return { totalOrders, pendingOrders, completedOrders, totalAmount };
    }, [orders]);

    const recentOrders = orders.slice(0, 5);

    const cards = [
        {
            label: 'Total Orders Placed',
            value: stats.totalOrders,
            icon: <ShoppingCart size={22} />,
            gradient: 'from-teal-500 to-emerald-500',
            bg: 'bg-teal-50',
            iconColor: 'text-teal-600',
        },
        {
            label: 'Pending Orders',
            value: stats.pendingOrders,
            icon: <Clock size={22} />,
            gradient: 'from-amber-500 to-orange-500',
            bg: 'bg-amber-50',
            iconColor: 'text-amber-600',
        },
        {
            label: 'Completed Orders',
            value: stats.completedOrders,
            icon: <CheckCircle size={22} />,
            gradient: 'from-emerald-500 to-green-500',
            bg: 'bg-emerald-50',
            iconColor: 'text-emerald-600',
        },
        {
            label: 'Total Purchase Amount',
            value: `₹${stats.totalAmount.toLocaleString('en-IN')}`,
            icon: <DollarSign size={22} />,
            gradient: 'from-purple-500 to-violet-500',
            bg: 'bg-purple-50',
            iconColor: 'text-purple-600',
        },
    ];

    return (
        <div className="space-y-8">
            {/* Welcome Banner */}
            <div className="bg-gradient-to-r from-teal-600 via-emerald-600 to-teal-700 rounded-2xl p-6 text-white shadow-xl shadow-teal-500/20 relative overflow-hidden">
                <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full" />
                <div className="absolute -right-5 bottom-0 w-24 h-24 bg-white/5 rounded-full" />
                <div className="relative z-10">
                    <p className="text-teal-100 text-sm font-medium mb-1">Welcome back 👋</p>
                    <h1 className="text-2xl md:text-3xl font-bold capitalize">{dealerName}</h1>
                    <p className="text-teal-200 text-sm mt-2">
                        Here's a summary of your dealer activity on PaintCo SCM.
                    </p>
                    <div className="mt-4 flex items-center gap-4">
                        <Link
                            to="/dealer/products"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-white text-teal-700 font-semibold rounded-xl text-sm hover:bg-teal-50 transition-colors shadow-sm"
                        >
                            <Package size={16} />
                            Browse Products
                        </Link>
                        <Link
                            to="/dealer/orders"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 text-white font-semibold rounded-xl text-sm hover:bg-white/30 transition-colors"
                        >
                            <TrendingUp size={16} />
                            My Orders
                        </Link>
                    </div>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {cards.map((card, i) => (
                    <div
                        key={i}
                        className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-xl ${card.bg}`}>
                                <span className={card.iconColor}>{card.icon}</span>
                            </div>
                            <span className={`text-xs font-bold px-2.5 py-1 rounded-full bg-gradient-to-r ${card.gradient} text-white`}>
                                Live
                            </span>
                        </div>
                        <p className="text-gray-500 text-sm font-medium">{card.label}</p>
                        <p className="text-2xl font-bold text-gray-800 mt-1">{card.value}</p>
                    </div>
                ))}
            </div>

            {/* Recent Orders Table */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                    <h3 className="text-base font-bold text-gray-800 flex items-center gap-2">
                        <ShoppingCart size={18} className="text-teal-500" />
                        Recent Orders
                    </h3>
                    <Link
                        to="/dealer/orders"
                        className="text-sm text-teal-600 font-semibold flex items-center gap-1 hover:underline"
                    >
                        View all <ArrowRight size={14} />
                    </Link>
                </div>

                {recentOrders.length === 0 ? (
                    <div className="p-12 text-center">
                        <ShoppingCart size={40} className="text-gray-200 mx-auto mb-3" />
                        <p className="text-gray-400 font-medium">No orders yet</p>
                        <p className="text-gray-300 text-sm">Start by placing your first order</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="bg-gray-50/80">
                                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Order ID</th>
                                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Product</th>
                                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Qty</th>
                                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Amount</th>
                                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {recentOrders.map((order) => (
                                    <tr key={order.id} className="hover:bg-gray-50/80 transition-colors">
                                        <td className="px-6 py-4 font-mono text-xs font-semibold text-gray-600">{order.id}</td>
                                        <td className="px-6 py-4 font-medium text-gray-800">{order.productName}</td>
                                        <td className="px-6 py-4 text-gray-600">{order.qty} units</td>
                                        <td className="px-6 py-4 font-semibold text-gray-800">₹{order.totalAmount.toLocaleString('en-IN')}</td>
                                        <td className="px-6 py-4 text-gray-500">{order.date}</td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${statusColors[order.status] || 'bg-gray-100 text-gray-600'}`}>
                                                {order.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DealerDashboard;
