import React, { useState } from 'react';
import { ShoppingCart, AlertCircle, CheckCircle, XCircle, Package } from 'lucide-react';
import { useDealerOrders } from '../../context/DealerOrdersContext';

const statusColors = {
    Pending: 'bg-amber-100 text-amber-700 border border-amber-200',
    Dispatched: 'bg-blue-100 text-blue-700 border border-blue-200',
    Delivered: 'bg-emerald-100 text-emerald-700 border border-emerald-200',
};

const statusIcons = {
    Pending: <AlertCircle size={13} />,
    Dispatched: <ShoppingCart size={13} />,
    Delivered: <CheckCircle size={13} />,
};

const DealerOrders = () => {
    const { orders, cancelOrder } = useDealerOrders();
    const [filterStatus, setFilterStatus] = useState('All');
    const [confirmCancel, setConfirmCancel] = useState(null);
    const [toast, setToast] = useState(null);

    const statuses = ['All', 'Pending', 'Dispatched', 'Delivered'];

    const filtered = filterStatus === 'All'
        ? orders
        : orders.filter(o => o.status === filterStatus);

    const handleCancelConfirm = () => {
        cancelOrder(confirmCancel);
        setConfirmCancel(null);
        setToast({ message: 'Order cancelled successfully.' });
        setTimeout(() => setToast(null), 3000);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">My Orders</h2>
                    <p className="text-gray-500 text-sm mt-1">Track and manage your purchase orders</p>
                </div>
                <span className="bg-teal-50 text-teal-700 text-sm font-semibold px-3 py-1.5 rounded-full border border-teal-200 self-start sm:self-auto">
                    {filtered.length} orders
                </span>
            </div>

            {/* Status Tabs */}
            <div className="flex flex-wrap gap-2">
                {statuses.map(s => (
                    <button
                        key={s}
                        onClick={() => setFilterStatus(s)}
                        className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all ${filterStatus === s
                                ? 'bg-teal-600 text-white border-teal-600 shadow-sm shadow-teal-500/20'
                                : 'bg-white text-gray-500 border-gray-200 hover:border-teal-300 hover:text-teal-600'
                            }`}
                    >
                        {s}
                        <span className={`ml-2 text-xs font-bold px-1.5 py-0.5 rounded-full ${filterStatus === s ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'
                            }`}>
                            {s === 'All' ? orders.length : orders.filter(o => o.status === s).length}
                        </span>
                    </button>
                ))}
            </div>

            {/* Orders Table */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                {filtered.length === 0 ? (
                    <div className="py-16 text-center">
                        <Package size={48} className="text-gray-200 mx-auto mb-4" />
                        <p className="text-gray-400 font-medium">No orders found</p>
                        <p className="text-gray-300 text-sm">
                            {filterStatus === 'All' ? 'You haven\'t placed any orders yet.' : `No ${filterStatus} orders.`}
                        </p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="bg-gray-50/80">
                                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Order ID</th>
                                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Product</th>
                                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Qty</th>
                                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Amount</th>
                                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {filtered.map((order) => (
                                    <tr key={order.id} className="hover:bg-gray-50/60 transition-colors group">
                                        <td className="px-6 py-4 font-mono text-xs font-bold text-gray-500">{order.id}</td>
                                        <td className="px-6 py-4">
                                            <span className="font-semibold text-gray-800">{order.productName}</span>
                                        </td>
                                        <td className="px-6 py-4 text-gray-600">{order.qty} units</td>
                                        <td className="px-6 py-4 font-bold text-gray-800">₹{order.totalAmount.toLocaleString('en-IN')}</td>
                                        <td className="px-6 py-4 text-gray-500 text-xs">{order.date}</td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${statusColors[order.status] || 'bg-gray-100 text-gray-600'}`}>
                                                {statusIcons[order.status]}
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            {order.status === 'Pending' ? (
                                                <button
                                                    onClick={() => setConfirmCancel(order.id)}
                                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-50 text-red-600 border border-red-200 rounded-lg text-xs font-semibold hover:bg-red-100 transition-colors"
                                                >
                                                    <XCircle size={13} />
                                                    Cancel
                                                </button>
                                            ) : (
                                                <span className="text-gray-300 text-xs">—</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Cancel Confirm Modal */}
            {confirmCancel && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-3 bg-red-100 rounded-xl">
                                <XCircle size={24} className="text-red-600" />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-800">Cancel Order?</h3>
                                <p className="text-gray-500 text-sm">Order <span className="font-mono font-bold">{confirmCancel}</span></p>
                            </div>
                        </div>
                        <p className="text-gray-600 text-sm mb-6">Are you sure you want to cancel this order? This action cannot be undone.</p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setConfirmCancel(null)}
                                className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-semibold text-sm hover:bg-gray-50 transition-colors"
                            >
                                Keep Order
                            </button>
                            <button
                                onClick={handleCancelConfirm}
                                className="flex-1 py-2.5 rounded-xl bg-red-600 text-white font-semibold text-sm hover:bg-red-700 transition-colors"
                            >
                                Yes, Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Toast */}
            {toast && (
                <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-2xl shadow-xl bg-emerald-600 text-white">
                    <CheckCircle size={20} />
                    <span className="font-semibold text-sm">{toast.message}</span>
                </div>
            )}
        </div>
    );
};

export default DealerOrders;
