import React, { useState } from 'react';
import { Search, Filter, Plus, Edit3, AlertTriangle, Package, X, CheckCircle, Save } from 'lucide-react';
import { useWarehouse } from '../../context/WarehouseContext';

const categoryColors = {
    Interior: 'bg-blue-100 text-blue-700',
    Exterior: 'bg-green-100 text-green-700',
    Primer: 'bg-orange-100 text-orange-700',
    Enamel: 'bg-purple-100 text-purple-700',
};

const stockStatus = (stock, reorder) => {
    if (stock === 0) return { label: 'Out of Stock', cls: 'bg-red-100 text-red-700 border-red-200' };
    if (stock < reorder) return { label: 'Low Stock', cls: 'bg-amber-100 text-amber-700 border-amber-200' };
    return { label: 'In Stock', cls: 'bg-emerald-100 text-emerald-700 border-emerald-200' };
};

const WarehouseInventory = () => {
    const { products, updateStock, addNewStock, profile } = useWarehouse();
    const [search, setSearch] = useState('');
    const [catFilter, setCatFilter] = useState('All');
    const [editModal, setEditModal] = useState(null); // product being edited
    const [addModal, setAddModal] = useState(null);  // product to add stock to
    const [editQty, setEditQty] = useState('');
    const [addQty, setAddQty] = useState('');
    const [editErr, setEditErr] = useState('');
    const [addErr, setAddErr] = useState('');
    const [toast, setToast] = useState(null);

    const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];
    const filtered = products.filter(p => {
        const s = search.toLowerCase();
        return (p.name.toLowerCase().includes(s) || p.sku.toLowerCase().includes(s)) &&
            (catFilter === 'All' || p.category === catFilter);
    });

    const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 3000); };

    const handleUpdateStock = () => {
        const val = Number(editQty);
        if (isNaN(val) || !Number.isInteger(val)) { setEditErr('Please enter a valid whole number.'); return; }
        if (val < 0) { setEditErr('Stock cannot be negative.'); return; }
        updateStock(editModal.id, val, profile?.name || 'Manager');
        setEditModal(null);
        showToast(`Stock updated for ${editModal.name}`);
    };

    const handleAddStock = () => {
        const val = Number(addQty);
        if (isNaN(val) || !Number.isInteger(val) || val <= 0) { setAddErr('Enter a positive whole number.'); return; }
        addNewStock(addModal.id, val, profile?.name || 'Manager');
        setAddModal(null);
        showToast(`${val} units added to ${addModal.name}`);
    };

    const lowCount = products.filter(p => p.stock > 0 && p.stock < p.reorderLevel).length;
    const outCount = products.filter(p => p.stock === 0).length;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">Inventory Management</h2>
                    <p className="text-gray-500 text-sm mt-1">Monitor stock levels and update quantities</p>
                </div>
                <div className="flex gap-2 flex-wrap">
                    {lowCount > 0 && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-100 text-amber-700 text-xs font-bold border border-amber-200">
                            <AlertTriangle size={13} /> {lowCount} Low Stock
                        </span>
                    )}
                    {outCount > 0 && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-100 text-red-700 text-xs font-bold border border-red-200">
                            <AlertTriangle size={13} /> {outCount} Out of Stock
                        </span>
                    )}
                </div>
            </div>

            {/* Search & Filter */}
            <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                    <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="text" placeholder="Search by name or SKU..."
                        value={search} onChange={e => setSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white/80 text-sm" />
                </div>
                <div className="relative sm:w-44">
                    <Filter size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <select value={catFilter} onChange={e => setCatFilter(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white/80 text-sm appearance-none cursor-pointer">
                        {categories.map(c => <option key={c}>{c}</option>)}
                    </select>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                {filtered.length === 0 ? (
                    <div className="py-16 text-center">
                        <Package size={48} className="text-gray-200 mx-auto mb-4" />
                        <p className="text-gray-400 font-medium">No products found</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="bg-gray-50/80">
                                    {['Product Name', 'Category', 'SKU', 'Current Stock', 'Reorder Level', 'Status', 'Actions'].map(h => (
                                        <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {filtered.map(p => {
                                    const st = stockStatus(p.stock, p.reorderLevel);
                                    const isLow = p.stock < p.reorderLevel;
                                    return (
                                        <tr key={p.id} className={`hover:bg-gray-50/60 transition-colors ${isLow ? 'bg-amber-50/30' : ''}`}>
                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-2">
                                                    <span className="font-semibold text-gray-800">{p.name}</span>
                                                    {isLow && <AlertTriangle size={13} className={p.stock === 0 ? 'text-red-500' : 'text-amber-500'} />}
                                                </div>
                                            </td>
                                            <td className="px-5 py-4">
                                                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${categoryColors[p.category] || 'bg-gray-100 text-gray-600'}`}>
                                                    {p.category}
                                                </span>
                                            </td>
                                            <td className="px-5 py-4 font-mono text-xs text-gray-500">{p.sku}</td>
                                            <td className="px-5 py-4">
                                                <span className={`font-bold text-lg ${p.stock === 0 ? 'text-red-600' : p.stock < p.reorderLevel ? 'text-amber-600' : 'text-gray-800'}`}>
                                                    {p.stock}
                                                </span>
                                                <span className="text-gray-400 text-xs ml-1">units</span>
                                            </td>
                                            <td className="px-5 py-4 text-gray-600">{p.reorderLevel}</td>
                                            <td className="px-5 py-4">
                                                <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold border ${st.cls}`}>{st.label}</span>
                                            </td>
                                            <td className="px-5 py-4">
                                                <div className="flex gap-2">
                                                    <button onClick={() => { setEditModal(p); setEditQty(String(p.stock)); setEditErr(''); }}
                                                        className="inline-flex items-center gap-1 px-3 py-1.5 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-lg text-xs font-semibold hover:bg-indigo-100 transition-colors">
                                                        <Edit3 size={12} /> Update
                                                    </button>
                                                    <button onClick={() => { setAddModal(p); setAddQty(''); setAddErr(''); }}
                                                        className="inline-flex items-center gap-1 px-3 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-lg text-xs font-semibold hover:bg-emerald-100 transition-colors">
                                                        <Plus size={12} /> Add
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Update Stock Modal */}
            {editModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden">
                        <div className="bg-gradient-to-r from-indigo-500 to-blue-600 px-6 py-5 text-white flex justify-between items-start">
                            <div>
                                <h3 className="text-lg font-bold">Update Stock</h3>
                                <p className="text-indigo-100 text-sm mt-0.5">{editModal.name} · {editModal.sku}</p>
                            </div>
                            <button onClick={() => setEditModal(null)} className="p-1 hover:bg-white/20 rounded-lg transition-colors"><X size={20} /></button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div className="bg-gray-50 rounded-xl p-3 text-sm flex justify-between">
                                <span className="text-gray-500">Current Stock</span>
                                <span className="font-bold text-gray-800">{editModal.stock} units</span>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1.5">New Quantity</label>
                                <input type="number" min={0} value={editQty}
                                    onChange={e => { setEditQty(e.target.value); setEditErr(''); }}
                                    className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 ${editErr ? 'border-red-400 focus:ring-red-400' : 'border-gray-200 focus:ring-indigo-500'}`} />
                                {editErr && <p className="text-red-500 text-xs mt-1">{editErr}</p>}
                            </div>
                            <div className="flex gap-3 pt-1">
                                <button onClick={() => setEditModal(null)}
                                    className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-semibold text-sm hover:bg-gray-50 transition-colors">Cancel</button>
                                <button onClick={handleUpdateStock}
                                    className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-500 text-white font-semibold text-sm hover:from-indigo-600 hover:to-blue-600 transition-all">
                                    <span className="flex items-center justify-center gap-1.5"><Save size={14} /> Save</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Add Stock Modal */}
            {addModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden">
                        <div className="bg-gradient-to-r from-emerald-500 to-green-600 px-6 py-5 text-white flex justify-between items-start">
                            <div>
                                <h3 className="text-lg font-bold">Add New Stock</h3>
                                <p className="text-emerald-100 text-sm mt-0.5">{addModal.name} · Current: {addModal.stock} units</p>
                            </div>
                            <button onClick={() => setAddModal(null)} className="p-1 hover:bg-white/20 rounded-lg transition-colors"><X size={20} /></button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1.5">Units to Add</label>
                                <input type="number" min={1} value={addQty}
                                    onChange={e => { setAddQty(e.target.value); setAddErr(''); }}
                                    placeholder="e.g. 50"
                                    className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 ${addErr ? 'border-red-400 focus:ring-red-400' : 'border-gray-200 focus:ring-emerald-500'}`} />
                                {addErr && <p className="text-red-500 text-xs mt-1">{addErr}</p>}
                            </div>
                            {addQty && Number(addQty) > 0 && (
                                <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-100 text-sm flex justify-between">
                                    <span className="text-gray-500">New Total</span>
                                    <span className="font-bold text-emerald-700">{addModal.stock + Number(addQty)} units</span>
                                </div>
                            )}
                            <div className="flex gap-3 pt-1">
                                <button onClick={() => setAddModal(null)}
                                    className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-semibold text-sm hover:bg-gray-50 transition-colors">Cancel</button>
                                <button onClick={handleAddStock}
                                    className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 text-white font-semibold text-sm hover:from-emerald-600 hover:to-green-600 transition-all">
                                    <span className="flex items-center justify-center gap-1.5"><Plus size={14} /> Add Stock</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Toast */}
            {toast && (
                <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-2xl shadow-xl bg-emerald-600 text-white">
                    <CheckCircle size={20} />
                    <span className="font-semibold text-sm">{toast}</span>
                </div>
            )}
        </div>
    );
};

export default WarehouseInventory;
