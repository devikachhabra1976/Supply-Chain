import React, { useMemo, useState } from 'react';
import { CheckCircle, Truck, XCircle, Eye } from 'lucide-react';
import { useOrders } from '../../context/OrdersContext';

const Orders = () => {
    const { orders, approveOrder, rejectOrder, markDelivered } = useOrders();
    const [filter, setFilter] = useState('All');
    const [search, setSearch] = useState('');
    const [viewOrder, setViewOrder] = useState(null);
    const [rejectTarget, setRejectTarget] = useState(null);

    const filtered = useMemo(() => {
        let list = orders.slice();
        if (filter !== 'All') list = list.filter(o => o.status === filter);
        if (search) list = list.filter(o => o.dealer.toLowerCase().includes(search.toLowerCase()));
        return list;
    }, [orders, filter, search]);

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Orders Management</h2>

            <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                    <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search dealer" className="px-3 py-2 border rounded" />
                    <select value={filter} onChange={e => setFilter(e.target.value)} className="px-3 py-2 border rounded">
                        <option value="All">All</option>
                        <option value="Pending">Pending</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Rejected">Rejected</option>
                    </select>
                </div>
                <div className="text-sm text-gray-500">Showing {filtered.length} orders</div>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50/50 text-gray-600 uppercase text-xs">
                        <tr>
                            <th className="px-6 py-4">Order ID</th>
                            <th className="px-6 py-4">Dealer</th>
                            <th className="px-6 py-4">Date</th>
                            <th className="px-6 py-4">Amount</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {filtered.map((order) => (
                            <tr key={order.id} className="hover:bg-gray-50/50 transition-colors">
                                <td className="px-6 py-4 font-medium text-gray-900">{order.id}</td>
                                <td className="px-6 py-4 text-gray-600">{order.dealer}</td>
                                <td className="px-6 py-4 text-gray-500">{order.date}</td>
                                <td className="px-6 py-4 font-medium text-gray-900">{order.amount}</td>
                                <td className="px-6 py-4">
                                    <StatusBadge status={order.status} />
                                </td>
                                <td className="px-6 py-4 flex space-x-2">
                                    <button onClick={() => setViewOrder(order)} className="p-2 text-gray-500 hover:text-teal-600 rounded-lg transition-colors" title="View Details">
                                        <Eye size={18} />
                                    </button>
                                    {order.status === 'Pending' && (
                                        <>
                                            <button
                                                onClick={() => approveOrder(order.id)}
                                                className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                                                title="Approve Order (mark as Shipped)"
                                            >
                                                <CheckCircle size={18} />
                                            </button>
                                            <button
                                                onClick={() => setRejectTarget(order)}
                                                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                                title="Reject Order"
                                            >
                                                <XCircle size={18} />
                                            </button>
                                        </>
                                    )}
                                    {order.status === 'Shipped' && (
                                        <button
                                            onClick={() => markDelivered(order.id)}
                                            className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                            title="Mark Delivered"
                                        >
                                            <Truck size={18} />
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* View Order Modal */}
            {viewOrder && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                    <div className="bg-white p-6 rounded-lg w-full max-w-lg">
                        <h3 className="text-lg font-bold">Order {viewOrder.id}</h3>
                        <p className="text-sm text-gray-600">Dealer: {viewOrder.dealer}</p>
                        <p className="text-sm text-gray-600">Date: {viewOrder.date}</p>
                        <p className="text-sm text-gray-600">Amount: {viewOrder.amount}</p>
                        <p className="text-sm text-gray-600">Status: <StatusBadge status={viewOrder.status} /></p>
                        <div className="mt-4 flex justify-end gap-2">
                            <button onClick={() => setViewOrder(null)} className="px-3 py-2 bg-gray-100 rounded">Close</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Reject Confirmation Modal */}
            {rejectTarget && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-sm p-6">
                        <h4 className="text-lg font-semibold">Confirm Reject</h4>
                        <p className="text-sm text-gray-600 mt-2">Are you sure you want to reject order <strong>{rejectTarget.id}</strong> from <strong>{rejectTarget.dealer}</strong>?</p>
                        <div className="mt-4 flex justify-end gap-2">
                            <button onClick={() => setRejectTarget(null)} className="px-3 py-2 bg-gray-100 rounded">Cancel</button>
                            <button onClick={() => { rejectOrder(rejectTarget.id); setRejectTarget(null); }} className="px-3 py-2 bg-red-600 text-white rounded">Reject</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const StatusBadge = ({ status }) => {
    const map = {
        Pending: 'bg-yellow-100 text-yellow-700',
        Shipped: 'bg-purple-100 text-purple-700',
        Delivered: 'bg-green-100 text-green-700',
        Rejected: 'bg-red-100 text-red-700'
    };
    const cls = map[status] || 'bg-gray-100 text-gray-700';
    return <span className={`px-3 py-1 rounded-full text-xs font-medium ${cls}`}>{status}</span>;
};

export default Orders;