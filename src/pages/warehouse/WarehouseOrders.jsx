import React, { useMemo, useState } from 'react';
import { Truck, CheckCircle2, Clock, Search, AlertTriangle, Check, X } from 'lucide-react';
import { useWarehouse } from '../../context/WarehouseContext';

const WarehouseOrders = () => {
    const { orders, products, approveOrder, dispatchOrder, deliverOrder } = useWarehouse();
    const [query, setQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [confirmModal, setConfirmModal] = useState({ open: false, orderId: null, onConfirm: null, message: '' });
    const [info, setInfo] = useState(null);

    const today = new Date().toISOString().split('T')[0];

    const totals = useMemo(() => {
        const totalProducts = products.reduce((s, p) => s + (Number(p.stock) || 0), 0);
        const lowStock = products.filter(p => p.stock > 0 && p.stock < p.reorderLevel).length + products.filter(p => p.stock === 0).length;
        const pending = orders.filter(o => o.status === 'Pending').length;
        const dispatchedToday = orders.filter(o => o.status === 'Dispatched' && o.date === today).length;
        return { totalProducts, lowStock, pending, dispatchedToday };
    }, [products, orders, today]);

    const filtered = orders.filter(o => {
        const q = query.toLowerCase();
        const matchQ = !q || o.id.toLowerCase().includes(q) || o.dealer.toLowerCase().includes(q) || o.product.toLowerCase().includes(q);
        const matchStatus = statusFilter === 'All' || o.status === statusFilter;
        return matchQ && matchStatus;
    }).sort((a, b) => new Date(b.date) - new Date(a.date));

    const productStock = (productId) => products.find(p => p.id === productId)?.stock ?? 0;

    const handleApprove = (id) => {
        approveOrder(id);
        setInfo('Order approved');
        setTimeout(() => setInfo(null), 2500);
    };

    const handleDispatch = (order) => {
        const available = productStock(order.productId);
        if (order.qty > available) {
            setInfo('Not enough stock to dispatch this order');
            setTimeout(() => setInfo(null), 3000);
            return;
        }
        setConfirmModal({ open: true, orderId: order.id, message: `Dispatch ${order.qty} units of ${order.product} to ${order.dealer}?`, onConfirm: () => { dispatchOrder(order.id); setConfirmModal({ open: false, orderId: null, onConfirm: null, message: '' }); setInfo('Order dispatched'); setTimeout(() => setInfo(null), 2500); } });
    };

    const handleDeliver = (id) => {
        setConfirmModal({ open: true, orderId: id, message: 'Mark order as delivered?', onConfirm: () => { deliverOrder(id); setConfirmModal({ open: false, orderId: null, onConfirm: null, message: '' }); setInfo('Order marked delivered'); setTimeout(() => setInfo(null), 2500); } });
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">Dispatch Orders</h2>
                    <p className="text-sm text-gray-500">Manage incoming dealer orders and dispatches</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="bg-white/80 rounded-xl p-3 border border-gray-100 text-sm">
                        <p className="text-xs text-gray-500">Total Products in Stock</p>
                        <div className="font-bold text-lg">{totals.totalProducts}</div>
                    </div>
                    <div className="bg-amber-50 rounded-xl p-3 border border-amber-100 text-sm">
                        <p className="text-xs text-amber-700">Low Stock Items</p>
                        <div className="font-bold text-lg text-amber-700">{totals.lowStock}</div>
                    </div>
                    <div className="bg-white/80 rounded-xl p-3 border border-gray-100 text-sm">
                        <p className="text-xs text-gray-500">Pending Dispatch Orders</p>
                        <div className="font-bold text-lg">{totals.pending}</div>
                    </div>
                    <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-100 text-sm">
                        <p className="text-xs text-emerald-700">Dispatched Orders Today</p>
                        <div className="font-bold text-lg text-emerald-700">{totals.dispatchedToday}</div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white/80 rounded-2xl border border-gray-100 shadow-sm p-4">
                    <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                            <Search size={16} className="text-gray-400" />
                            <input placeholder="Search by order id, dealer or product" value={query} onChange={e => setQuery(e.target.value)} className="px-3 py-2 rounded-lg border border-gray-200 text-sm" />
                        </div>
                        <div className="flex items-center gap-2">
                            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="px-3 py-2 border rounded text-sm">
                                <option>All</option>
                                <option>Pending</option>
                                <option>Approved</option>
                                <option>Dispatched</option>
                                <option>Delivered</option>
                            </select>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="bg-gray-50 text-gray-600 text-xs uppercase">
                                    <th className="px-4 py-3 text-left">Order ID</th>
                                    <th className="px-4 py-3 text-left">Dealer</th>
                                    <th className="px-4 py-3">Product</th>
                                    <th className="px-4 py-3">Qty</th>
                                    <th className="px-4 py-3">Date</th>
                                    <th className="px-4 py-3">Status</th>
                                    <th className="px-4 py-3">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {filtered.map(order => (
                                    <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-4 py-3 font-mono text-xs">{order.id}</td>
                                        <td className="px-4 py-3 font-semibold text-gray-800">{order.dealer}</td>
                                        <td className="px-4 py-3 text-gray-600">{order.product}</td>
                                        <td className="px-4 py-3 font-bold">{order.qty}</td>
                                        <td className="px-4 py-3 text-gray-500 font-mono text-xs">{order.date}</td>
                                        <td className="px-4 py-3">
                                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${order.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : order.status === 'Dispatched' ? 'bg-emerald-100 text-emerald-700' : order.status === 'Delivered' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}>{order.status}</span>
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-2">
                                                {order.status === 'Pending' && (
                                                    <button onClick={() => handleApprove(order.id)} className="px-2 py-1 text-xs bg-emerald-50 text-emerald-700 border border-emerald-100 rounded">Approve</button>
                                                )}
                                                {order.status !== 'Dispatched' && (
                                                    <button onClick={() => handleDispatch(order)} className="px-2 py-1 text-xs bg-indigo-50 text-indigo-700 border border-indigo-100 rounded">Dispatch</button>
                                                )}
                                                {order.status !== 'Delivered' && (
                                                    <button onClick={() => handleDeliver(order.id)} className="px-2 py-1 text-xs bg-emerald-50 text-emerald-700 border border-emerald-100 rounded">Mark Delivered</button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="bg-white/80 rounded-2xl border border-gray-100 shadow-sm p-4">
                    <h4 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2"><AlertTriangle size={16} className="text-amber-600" /> Low Stock Alerts</h4>
                    <div className="text-sm text-gray-600">
                        {products.filter(p => p.stock <= 0 || p.stock < p.reorderLevel).length === 0 ? (
                            <p className="text-gray-400">No low stock items</p>
                        ) : (
                            <ul className="space-y-2">
                                {products.filter(p => p.stock <= 0 || p.stock < p.reorderLevel).map(p => (
                                    <li key={p.id} className="flex items-center justify-between">
                                        <div>
                                            <div className="font-semibold text-gray-800">{p.name}</div>
                                            <div className="text-xs text-gray-500">{p.sku} · {p.category}</div>
                                        </div>
                                        <div className="text-right">
                                            <div className={`font-bold ${p.stock === 0 ? 'text-red-600' : 'text-amber-600'}`}>{p.stock} units</div>
                                            <div className="text-xs text-gray-400">Reorder: {p.reorderLevel}</div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            </div>

            <div className="bg-white/80 rounded-2xl border border-gray-100 shadow-sm p-4">
                <h4 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2"><Truck size={16} /> Recent Dispatch Activity</h4>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <th className="px-4 py-3 text-left">#</th>
                                <th className="px-4 py-3 text-left">Order ID</th>
                                <th className="px-4 py-3">Product</th>
                                <th className="px-4 py-3">Qty</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {orders.slice(0, 8).map((o, idx) => (
                                <tr key={o.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-4 py-3 font-mono text-xs">{idx + 1}</td>
                                    <td className="px-4 py-3 font-semibold">{o.id}</td>
                                    <td className="px-4 py-3 text-gray-600">{o.product}</td>
                                    <td className="px-4 py-3 font-bold">{o.qty}</td>
                                    <td className="px-4 py-3"><span className={`px-2 py-1 rounded-full text-xs font-semibold ${o.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : o.status === 'Dispatched' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>{o.status}</span></td>
                                    <td className="px-4 py-3 text-gray-500 font-mono text-xs">{o.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Confirm Modal */}
            {confirmModal.open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                    <div className="bg-white p-6 rounded-lg w-full max-w-sm">
                        <h4 className="text-lg font-bold mb-2">Confirm</h4>
                        <p className="text-sm text-gray-700 mb-4">{confirmModal.message}</p>
                        <div className="flex justify-end gap-2">
                            <button onClick={() => setConfirmModal({ open: false, orderId: null, onConfirm: null, message: '' })} className="px-3 py-2 bg-gray-100 rounded">Cancel</button>
                            <button onClick={() => { if (confirmModal.onConfirm) confirmModal.onConfirm(); }} className="px-3 py-2 bg-indigo-600 text-white rounded">Confirm</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Info Toast */}
            {info && (
                <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-2xl shadow-xl bg-indigo-600 text-white">
                    <Check size={18} />
                    <span className="font-semibold text-sm">{info}</span>
                </div>
            )}
        </div>
    );
};

export default WarehouseOrders;
