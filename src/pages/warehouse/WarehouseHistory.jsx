import React, { useState } from 'react';
import { History, TrendingUp, TrendingDown, Search } from 'lucide-react';
import { useWarehouse } from '../../context/WarehouseContext';

const WarehouseHistory = () => {
    const { history } = useWarehouse();
    const [search, setSearch] = useState('');
    const [typeFilter, setTypeFilter] = useState('All');

    const types = ['All', 'Added', 'Reduced'];

    const filtered = history.filter(h => {
        const matchSearch = h.product.toLowerCase().includes(search.toLowerCase()) ||
            h.by.toLowerCase().includes(search.toLowerCase());
        const matchType = typeFilter === 'All' || h.type === typeFilter;
        return matchSearch && matchType;
    });

    const totalAdded = history.filter(h => h.type === 'Added').reduce((s, h) => s + h.qty, 0);
    const totalReduced = history.filter(h => h.type === 'Reduced').reduce((s, h) => s + h.qty, 0);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-gray-800">Stock Movement History</h2>
                <p className="text-gray-500 text-sm mt-1">Complete log of all stock additions and reductions</p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white/80 rounded-2xl border border-gray-100 shadow-sm p-4">
                    <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Total Events</p>
                    <p className="text-3xl font-bold text-gray-800 mt-1">{history.length}</p>
                </div>
                <div className="bg-emerald-50 rounded-2xl border border-emerald-100 shadow-sm p-4">
                    <div className="flex items-center gap-2 mb-1">
                        <TrendingUp size={16} className="text-emerald-600" />
                        <p className="text-emerald-600 text-xs font-semibold uppercase tracking-wider">Units Added</p>
                    </div>
                    <p className="text-3xl font-bold text-emerald-700">{totalAdded.toLocaleString('en-IN')}</p>
                </div>
                <div className="bg-red-50 rounded-2xl border border-red-100 shadow-sm p-4">
                    <div className="flex items-center gap-2 mb-1">
                        <TrendingDown size={16} className="text-red-500" />
                        <p className="text-red-500 text-xs font-semibold uppercase tracking-wider">Units Reduced</p>
                    </div>
                    <p className="text-3xl font-bold text-red-600">{totalReduced.toLocaleString('en-IN')}</p>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                    <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="text" placeholder="Search product or performed by..."
                        value={search} onChange={e => setSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white/80 text-sm" />
                </div>
                <div className="flex gap-2">
                    {types.map(t => (
                        <button key={t} onClick={() => setTypeFilter(t)}
                            className={`px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all ${typeFilter === t
                                    ? t === 'Added' ? 'bg-emerald-600 text-white border-emerald-600'
                                        : t === 'Reduced' ? 'bg-red-600 text-white border-red-600'
                                            : 'bg-indigo-600 text-white border-indigo-600'
                                    : 'bg-white text-gray-500 border-gray-200 hover:border-indigo-300 hover:text-indigo-600'
                                }`}>
                            {t}
                        </button>
                    ))}
                </div>
            </div>

            {/* History Log */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                {filtered.length === 0 ? (
                    <div className="py-16 text-center">
                        <History size={48} className="text-gray-200 mx-auto mb-4" />
                        <p className="text-gray-400 font-medium">No history entries found</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="bg-gray-50/80">
                                    {['#', 'Type', 'Product', 'Quantity', 'Date & Time', 'Performed By'].map(h => (
                                        <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {filtered.map((entry, idx) => (
                                    <tr key={entry.id} className="hover:bg-gray-50/60 transition-colors">
                                        <td className="px-5 py-4 text-gray-300 text-xs font-mono">{idx + 1}</td>
                                        <td className="px-5 py-4">
                                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${entry.type === 'Added'
                                                    ? 'bg-emerald-100 text-emerald-700 border-emerald-200'
                                                    : 'bg-red-100 text-red-700 border-red-200'
                                                }`}>
                                                {entry.type === 'Added' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                                                {entry.type}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4 font-semibold text-gray-800">{entry.product}</td>
                                        <td className="px-5 py-4">
                                            <span className={`font-bold text-base ${entry.type === 'Added' ? 'text-emerald-600' : 'text-red-600'}`}>
                                                {entry.type === 'Added' ? '+' : '-'}{entry.qty}
                                            </span>
                                            <span className="text-gray-400 text-xs ml-1">units</span>
                                        </td>
                                        <td className="px-5 py-4 text-gray-500 font-mono text-xs">{entry.date}</td>
                                        <td className="px-5 py-4 text-gray-600 text-xs">{entry.by}</td>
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

export default WarehouseHistory;
