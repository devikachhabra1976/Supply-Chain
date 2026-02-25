import React, { useMemo, useState } from 'react';
import { AlertCircle, Factory, Truck, ArrowRightLeft, CheckCircle } from 'lucide-react';
import { useDealers } from '../../context/DealersContext';

const Inventory = () => {
    const dealersCtx = useDealers();
    if (!dealersCtx) {
        return (
            <div className="p-6">Loading...</div>
        );
    }
    const { dealers, approveDealer, blockDealer, deleteDealer, addDealer } = dealersCtx;

    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [sortKey, setSortKey] = useState('orders');
    const [showCreate, setShowCreate] = useState(false);
    const [showAddModal, setShowAddModal] = useState(false);
    const [showAllocateModal, setShowAllocateModal] = useState(false);
    const [showMoveModal, setShowMoveModal] = useState(false);
    const [infoModal, setInfoModal] = useState({ open: false, message: '' });
    const [confirmModal, setConfirmModal] = useState({ open: false, message: '', onConfirm: null });

    const [stockItems, setStockItems] = useState([
        { id: 1, product: 'Acrylic Emulsion', warehouse: 'North Warehouse', stock: 50, minReq: 100, unitPrice: 1000, status: 'Low Stock' },
        { id: 2, product: 'Weather Guard', warehouse: 'Central Hub', stock: 300, minReq: 150, unitPrice: 2000, status: 'In Stock' },
        { id: 3, product: 'Gloss Enamel', warehouse: 'South Depot', stock: 20, minReq: 50, unitPrice: 1500, status: 'Critical' },
        { id: 4, product: 'Primer Base', warehouse: 'North Warehouse', stock: 800, minReq: 200, unitPrice: 625, status: 'In Stock' },
    ]);

    const { totalValue, totalStock, totalMinReq, stockAvailablePercent, lowStockCount } = useMemo(() => {
        const totalValue = stockItems.reduce((s, it) => s + (Number(it.stock || 0) * Number(it.unitPrice || 0)), 0);
        const totalStock = stockItems.reduce((s, it) => s + Number(it.stock || 0), 0);
        const totalMinReq = stockItems.reduce((s, it) => s + Number(it.minReq || 0), 0);
        const stockAvailablePercent = totalMinReq > 0 ? Math.min(100, Math.round((totalStock / totalMinReq) * 100)) : 100;
        const lowStockCount = stockItems.filter(it => (Number(it.minReq || 0) > 0) && Number(it.stock || 0) < Number(it.minReq || 0)).length;
        return { totalValue, totalStock, totalMinReq, stockAvailablePercent, lowStockCount };
    }, [stockItems]);

    const formatCurrencyShort = (num) => {
        if (num >= 1_000_000) return `$${(num / 1_000_000).toFixed(1)}M`;
        if (num >= 1_000) return `$${(num / 1_000).toFixed(1)}K`;
        return `$${num}`;
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800">Inventory Management</h2>
                <div className="flex space-x-2">
                    <button onClick={() => setShowAddModal(true)} className="flex items-center space-x-2 px-3 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all text-sm">
                        <Factory size={16} />
                        <span>Add Manufactured Stock</span>
                    </button>
                    <button onClick={() => setShowAllocateModal(true)} className="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all text-sm">
                        <Truck size={16} />
                        <span>Allocate Stock</span>
                    </button>
                    <button onClick={() => setShowMoveModal(true)} className="flex items-center space-x-2 px-3 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-all text-sm">
                        <ArrowRightLeft size={16} />
                        <span>Move Stock</span>
                    </button>
                </div>
            </div>

            {/* Info Modal */}
            {infoModal.open && (
                <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/40">
                    <div className="bg-white p-6 rounded-lg w-full max-w-sm">
                        <h4 className="text-lg font-bold mb-2">Notice</h4>
                        <p className="text-sm text-gray-700 mb-4">{infoModal.message}</p>
                        <div className="flex justify-end">
                            <button onClick={() => setInfoModal({ open: false, message: '' })} className="px-3 py-2 bg-indigo-600 text-white rounded">Close</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Confirm Modal */}
            {confirmModal.open && (
                <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/40">
                    <div className="bg-white p-6 rounded-lg w-full max-w-sm">
                        <h4 className="text-lg font-bold mb-2">Confirm</h4>
                        <p className="text-sm text-gray-700 mb-4">{confirmModal.message}</p>
                        <div className="flex justify-end gap-2">
                            <button onClick={() => setConfirmModal({ open: false, message: '', onConfirm: null })} className="px-3 py-2 bg-gray-100 rounded">Cancel</button>
                            <button onClick={() => { if (confirmModal.onConfirm) confirmModal.onConfirm(); setConfirmModal({ open: false, message: '', onConfirm: null }); }} className="px-3 py-2 bg-red-600 text-white rounded">Confirm</button>
                        </div>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-sm border border-gray-100">
                    <p className="text-gray-500 font-medium">Total Inventory Value</p>
                    <h3 className="text-2xl font-bold text-gray-800">{formatCurrencyShort(totalValue)}</h3>
                </div>
                <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-sm border border-gray-100">
                    <p className="text-gray-500 font-medium">Stock Available</p>
                    <h3 className="text-2xl font-bold text-green-600">{stockAvailablePercent}%</h3>
                </div>
                <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-sm border border-gray-100">
                    <p className="text-gray-500 font-medium">Low Stock Alerts</p>
                    <h3 className="text-2xl font-bold text-red-600">{lowStockCount} Items</h3>
                </div>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <AlertCircle className="text-orange-500" />
                        <h3 className="text-lg font-bold text-gray-800">Stock Alerts</h3>
                    </div>
                </div>
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
                        <tr>
                            <th className="px-6 py-4">Product</th>
                            <th className="px-6 py-4">Warehouse</th>
                            <th className="px-6 py-4">Current Stock</th>
                            <th className="px-6 py-4">Min. Required</th>
                            <th className="px-6 py-4">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {stockItems.map((item) => (
                            <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 font-medium text-gray-900">{item.product}</td>
                                <td className="px-6 py-4 text-gray-600">{item.warehouse}</td>
                                <td className="px-6 py-4 font-bold text-gray-800">{item.stock}</td>
                                <td className="px-6 py-4 text-gray-500">{item.minReq}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${item.status === 'In Stock' ? 'bg-green-100 text-green-700' :
                                        item.status === 'Low Stock' ? 'bg-yellow-100 text-yellow-700' :
                                            'bg-red-100 text-red-700'
                                        }`}>
                                        {item.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Add / Allocate / Move Modals */}
            {showAddModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                    <div className="bg-white p-6 rounded-lg w-full max-w-md">
                        <h4 className="text-lg font-bold mb-3">Add Manufactured Stock</h4>
                        <AddManufacturedForm onCancel={() => setShowAddModal(false)} onAdd={(payload) => {
                            setStockItems(prev => {
                                // find existing by product + warehouse
                                const idx = prev.findIndex(s => s.product === payload.product && s.warehouse === payload.warehouse);
                                if (idx >= 0) {
                                    const copy = prev.slice();
                                    const newStock = copy[idx].stock + payload.quantity;
                                    copy[idx] = { ...copy[idx], stock: newStock };
                                    if (payload.unitPrice) copy[idx].unitPrice = payload.unitPrice;
                                    copy[idx].status = deriveStatus(copy[idx].stock, copy[idx].minReq);
                                    return copy;
                                }
                                return [...prev, { id: Date.now(), product: payload.product, warehouse: payload.warehouse, stock: payload.quantity, minReq: payload.minReq || 0, unitPrice: payload.unitPrice || 0, status: deriveStatus(payload.quantity, payload.minReq || 0) }];
                            });
                            setShowAddModal(false);
                        }} showInfo={(msg) => setInfoModal({ open: true, message: msg })} />
                        
                    </div>
                </div>
            )}

            {showAllocateModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                    <div className="bg-white p-6 rounded-lg w-full max-w-md">
                        <h4 className="text-lg font-bold mb-3">Allocate Stock</h4>
                        <AllocateStockForm onCancel={() => setShowAllocateModal(false)} onAllocate={(payload) => {
                            const idx = stockItems.findIndex(s => s.id === Number(payload.itemId));
                            if (idx === -1) { setInfoModal({ open: true, message: 'Item not found' }); return; }
                            const available = stockItems[idx].stock;
                            const qty = Number(payload.quantity || 0);
                            if (qty > available) { setInfoModal({ open: true, message: 'Not enough stock' }); return; }
                            setStockItems(prev => {
                                const copy = prev.slice();
                                copy[idx] = { ...copy[idx], stock: copy[idx].stock - qty };
                                copy[idx].status = deriveStatus(copy[idx].stock, copy[idx].minReq);
                                return copy;
                            });
                            setShowAllocateModal(false);
                        }} items={stockItems} showInfo={(msg) => setInfoModal({ open: true, message: msg })} />
                    </div>
                </div>
            )}

            {showMoveModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                    <div className="bg-white p-6 rounded-lg w-full max-w-md">
                        <h4 className="text-lg font-bold mb-3">Move Stock</h4>
                        <MoveStockForm onCancel={() => setShowMoveModal(false)} onMove={(payload) => {
                            const srcIdx = stockItems.findIndex(s => s.id === Number(payload.sourceId));
                            if (srcIdx === -1) { setInfoModal({ open: true, message: 'Source item not found' }); return; }
                            const qty = Number(payload.quantity || 0);
                            if (qty > stockItems[srcIdx].stock) { setInfoModal({ open: true, message: 'Not enough stock to move' }); return; }
                            setStockItems(prev => {
                                const copy = prev.slice();
                                copy[srcIdx] = { ...copy[srcIdx], stock: copy[srcIdx].stock - qty };
                                copy[srcIdx].status = deriveStatus(copy[srcIdx].stock, copy[srcIdx].minReq);
                                const destIdx = copy.findIndex(s => s.product === copy[srcIdx].product && s.warehouse === payload.targetWarehouse);
                                if (destIdx >= 0) {
                                    copy[destIdx] = { ...copy[destIdx], stock: copy[destIdx].stock + qty };
                                    copy[destIdx].status = deriveStatus(copy[destIdx].stock, copy[destIdx].minReq);
                                } else {
                                    copy.push({ id: Date.now() + Math.random(), product: copy[srcIdx].product, warehouse: payload.targetWarehouse, stock: qty, minReq: copy[srcIdx].minReq || 0, unitPrice: copy[srcIdx].unitPrice || 0, status: deriveStatus(qty, copy[srcIdx].minReq || 0) });
                                }
                                return copy;
                            });
                            setShowMoveModal(false);
                        }} items={stockItems} showInfo={(msg) => setInfoModal({ open: true, message: msg })} />
                    </div>
                </div>
            )}

            {/* Dealer Management Section */}
            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                        <CheckCircle className="text-teal-500" />
                        Dealer Management
                    </h3>
                    <div className="flex items-center gap-2">
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search dealers" className="px-3 py-2 border rounded-md text-sm" />
                        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="px-3 py-2 border rounded-md text-sm">
                            <option>All</option>
                            <option>Active</option>
                            <option>Pending</option>
                            <option>Blocked</option>
                        </select>
                        <select value={sortKey} onChange={e => setSortKey(e.target.value)} className="px-3 py-2 border rounded-md text-sm">
                            <option value="orders">Sort: Orders</option>
                            <option value="name">Sort: Name</option>
                        </select>
                        <button onClick={() => setShowCreate(true)} className="px-3 py-2 bg-indigo-600 text-white rounded-md text-sm">Create Dealer</button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
                            <tr>
                                <th className="px-6 py-3">Name</th>
                                <th className="px-6 py-3">Location</th>
                                <th className="px-6 py-3">Total Orders</th>
                                <th className="px-6 py-3">Performance</th>
                                <th className="px-6 py-3">Status</th>
                                <th className="px-6 py-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {useMemo(() => {
                                let list = dealers.slice();
                                if (search) list = list.filter(d => d.name.toLowerCase().includes(search.toLowerCase()));
                                if (statusFilter !== 'All') list = list.filter(d => d.status === statusFilter);
                                if (sortKey === 'orders') list.sort((a, b) => (b.totalOrders || 0) - (a.totalOrders || 0));
                                else list.sort((a, b) => a.name.localeCompare(b.name));
                                return list;
                            }, [dealers, search, statusFilter, sortKey]).map(d => (
                                <tr key={d.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-gray-900">{d.name}</td>
                                    <td className="px-6 py-4 text-gray-600">{d.region || '—'}</td>
                                    <td className="px-6 py-4 font-bold text-gray-800">{d.totalOrders || 0}</td>
                                    <td className="px-6 py-4 text-gray-600">{d.performance || '—'}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${d.status === 'Active' ? 'bg-green-100 text-green-700' : d.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                                            {d.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 flex items-center gap-2">
                                        {d.status === 'Pending' && (
                                            <button onClick={() => approveDealer(d.id)} className="px-2 py-1 bg-green-100 text-green-700 rounded text-sm">Approve</button>
                                        )}
                                        <button onClick={() => blockDealer(d.id)} className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-sm">Toggle Block</button>
                                        <button onClick={() => {
                                            setConfirmModal({ open: true, message: 'Delete dealer? This cannot be undone.', onConfirm: () => { deleteDealer(d.id); setConfirmModal({ open: false, message: '', onConfirm: null }); } });
                                        }} className="px-2 py-1 bg-red-100 text-red-700 rounded text-sm">Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Create Dealer Modal */}
                {showCreate && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                        <div className="bg-white p-6 rounded-lg w-full max-w-md">
                            <h4 className="text-lg font-bold mb-3">Create Dealer</h4>
                            <CreateDealerForm onCancel={() => setShowCreate(false)} onCreate={(payload) => { addDealer(payload); setShowCreate(false); }} showInfo={(msg) => setInfoModal({ open: true, message: msg })} />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

const CreateDealerForm = ({ onCancel, onCreate, showInfo = () => {} }) => {
    const [name, setName] = useState('');
    const [region, setRegion] = useState('');
    const [orders, setOrders] = useState(0);
    const [performance, setPerformance] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name) { showInfo('Name is required'); return; }
        const payload = { id: Date.now(), name, region, totalOrders: Number(orders || 0), performance, status: 'Active' };
        onCreate(payload);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-3">
            <div>
                <label className="text-sm text-gray-700">Name</label>
                <input value={name} onChange={e => setName(e.target.value)} className="w-full mt-1 p-2 border rounded" />
            </div>
            <div>
                <label className="text-sm text-gray-700">Region / Location</label>
                <input value={region} onChange={e => setRegion(e.target.value)} className="w-full mt-1 p-2 border rounded" />
            </div>
            <div>
                <label className="text-sm text-gray-700">Initial Orders</label>
                <input type="number" value={orders} onChange={e => setOrders(e.target.value)} className="w-full mt-1 p-2 border rounded" />
            </div>
            <div>
                <label className="text-sm text-gray-700">Performance (optional)</label>
                <input value={performance} onChange={e => setPerformance(e.target.value)} className="w-full mt-1 p-2 border rounded" />
            </div>
            <div className="flex gap-2 justify-end">
                <button type="button" onClick={onCancel} className="px-3 py-2 bg-gray-100 rounded">Cancel</button>
                <button type="submit" className="px-3 py-2 bg-indigo-600 text-white rounded">Create</button>
            </div>
        </form>
    );
};

// Helpers and modal forms for stock actions
const deriveStatus = (stock, minReq) => {
    if (stock <= 0) return 'Critical';
    if (minReq && stock < minReq) return 'Low Stock';
    return 'In Stock';
};

const AddManufacturedForm = ({ onCancel, onAdd, showInfo = () => {} }) => {
    const [product, setProduct] = useState('');
    const [warehouse, setWarehouse] = useState('Main Warehouse');
    const [quantity, setQuantity] = useState(0);
    const [minReq, setMinReq] = useState(0);
    const [unitPrice, setUnitPrice] = useState(0);

    const handle = (e) => {
        e.preventDefault();
        if (!product) { showInfo('Product required'); return; }
        const payload = { product, warehouse, quantity: Number(quantity || 0), minReq: Number(minReq || 0), unitPrice: Number(unitPrice || 0) };
        onAdd(payload);
    };

    return (
        <form onSubmit={handle} className="space-y-3">
            <div>
                <label className="text-sm text-gray-700">Product</label>
                <input value={product} onChange={e => setProduct(e.target.value)} className="w-full mt-1 p-2 border rounded" />
            </div>
            <div>
                <label className="text-sm text-gray-700">Warehouse</label>
                <input value={warehouse} onChange={e => setWarehouse(e.target.value)} className="w-full mt-1 p-2 border rounded" />
            </div>
            <div>
                <label className="text-sm text-gray-700">Quantity</label>
                <input type="number" value={quantity} onChange={e => setQuantity(e.target.value)} className="w-full mt-1 p-2 border rounded" />
            </div>
            <div>
                <label className="text-sm text-gray-700">Min Required (optional)</label>
                <input type="number" value={minReq} onChange={e => setMinReq(e.target.value)} className="w-full mt-1 p-2 border rounded" />
            </div>
            <div>
                <label className="text-sm text-gray-700">Unit Price (per unit)</label>
                <input type="number" value={unitPrice} onChange={e => setUnitPrice(e.target.value)} className="w-full mt-1 p-2 border rounded" />
            </div>
            <div className="flex justify-end gap-2">
                <button type="button" onClick={onCancel} className="px-3 py-2 bg-gray-100 rounded">Cancel</button>
                <button type="submit" className="px-3 py-2 bg-indigo-600 text-white rounded">Add</button>
            </div>
        </form>
    );
};

const AllocateStockForm = ({ onCancel, onAllocate, items = [], showInfo = () => {} }) => {
    const [itemId, setItemId] = useState(items[0]?.id || '');
    const [quantity, setQuantity] = useState(0);
    const [recipient, setRecipient] = useState('Dealer');

    const handle = (e) => {
        e.preventDefault();
        if (!itemId) { showInfo('Select item'); return; }
        if (!quantity || Number(quantity) <= 0) { showInfo('Enter quantity'); return; }
        onAllocate({ itemId, quantity, recipient });
    };

    return (
        <form onSubmit={handle} className="space-y-3">
            <div>
                <label className="text-sm text-gray-700">Stock Item</label>
                <select value={itemId} onChange={e => setItemId(e.target.value)} className="w-full mt-1 p-2 border rounded">
                    <option value="">-- select --</option>
                    {items.map(i => <option key={i.id} value={i.id}>{i.product} — {i.warehouse} (Available: {i.stock})</option>)}
                </select>
            </div>
            <div>
                <label className="text-sm text-gray-700">Quantity to allocate</label>
                <input type="number" value={quantity} onChange={e => setQuantity(e.target.value)} className="w-full mt-1 p-2 border rounded" />
            </div>
            <div>
                <label className="text-sm text-gray-700">Recipient (optional)</label>
                <input value={recipient} onChange={e => setRecipient(e.target.value)} className="w-full mt-1 p-2 border rounded" />
            </div>
            <div className="flex justify-end gap-2">
                <button type="button" onClick={onCancel} className="px-3 py-2 bg-gray-100 rounded">Cancel</button>
                <button type="submit" className="px-3 py-2 bg-blue-600 text-white rounded">Allocate</button>
            </div>
        </form>
    );
};

const MoveStockForm = ({ onCancel, onMove, items = [], showInfo = () => {} }) => {
    const [sourceId, setSourceId] = useState(items[0]?.id || '');
    const [targetWarehouse, setTargetWarehouse] = useState('');
    const [quantity, setQuantity] = useState(0);

    const handle = (e) => {
        e.preventDefault();
        if (!sourceId) { showInfo('Select source'); return; }
        if (!targetWarehouse) { showInfo('Target warehouse required'); return; }
        if (!quantity || Number(quantity) <= 0) { showInfo('Enter quantity'); return; }
        onMove({ sourceId, targetWarehouse, quantity });
    };

    return (
        <form onSubmit={handle} className="space-y-3">
            <div>
                <label className="text-sm text-gray-700">Source Stock Item</label>
                <select value={sourceId} onChange={e => setSourceId(e.target.value)} className="w-full mt-1 p-2 border rounded">
                    <option value="">-- select --</option>
                    {items.map(i => <option key={i.id} value={i.id}>{i.product} — {i.warehouse} (Available: {i.stock})</option>)}
                </select>
            </div>
            <div>
                <label className="text-sm text-gray-700">Target Warehouse</label>
                <input value={targetWarehouse} onChange={e => setTargetWarehouse(e.target.value)} className="w-full mt-1 p-2 border rounded" />
            </div>
            <div>
                <label className="text-sm text-gray-700">Quantity to move</label>
                <input type="number" value={quantity} onChange={e => setQuantity(e.target.value)} className="w-full mt-1 p-2 border rounded" />
            </div>
            <div className="flex justify-end gap-2">
                <button type="button" onClick={onCancel} className="px-3 py-2 bg-gray-100 rounded">Cancel</button>
                <button type="submit" className="px-3 py-2 bg-teal-600 text-white rounded">Move</button>
            </div>
        </form>
    );
};

export default Inventory;