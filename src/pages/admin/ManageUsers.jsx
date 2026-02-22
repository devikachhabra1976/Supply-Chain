import React, { useState } from 'react';
import { UserCheck, UserX, Trash2, Plus, FileText, ShieldAlert } from 'lucide-react';
import { useDealers } from '../../context/DealersContext';

const DealerManagement = () => {
    const { dealers, approveDealer, rejectDealer, blockDealer, deleteDealer, addDealer } = useDealers();
    const [showPendingOnly, setShowPendingOnly] = useState(false);
    const [showCreate, setShowCreate] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800">Dealer Management</h2>
                <div className="flex space-x-3">
                    <button onClick={() => setShowPendingOnly(prev => !prev)} className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${showPendingOnly ? 'bg-indigo-600 text-white' : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'}`}>
                        <FileText size={18} />
                        <span>{showPendingOnly ? 'Showing Pending' : 'Review Applications'}</span>
                    </button>
                    <button onClick={() => setShowCreate(true)} className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-teal-500 to-emerald-600 text-white rounded-lg hover:shadow-lg transition-all duration-200">
                        <Plus size={18} />
                        <span>Create Dealer</span>
                    </button>
                </div>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50/50 text-gray-600 uppercase text-xs">
                        <tr>
                            <th className="px-6 py-4">Dealer Name</th>
                            <th className="px-6 py-4">Location</th>
                            <th className="px-6 py-4">Orders</th>
                            <th className="px-6 py-4">Performance</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {dealers.filter(d => !showPendingOnly || d.status === 'Pending').map((dealer) => (
                            <tr key={dealer.id} className="hover:bg-gray-50/50 transition-colors">
                                <td className="px-6 py-4 font-medium text-gray-900">{dealer.name}</td>
                                <td className="px-6 py-4 text-gray-600">{dealer.location}</td>
                                <td className="px-6 py-4 text-gray-600">{dealer.orders}</td>
                                <td className="px-6 py-4 text-gray-600">{dealer.performance}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${dealer.status === 'Active' ? 'bg-green-100 text-green-700' :
                                            dealer.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                                                'bg-red-100 text-red-700'
                                        }`}>
                                        {dealer.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 flex space-x-3">
                                    {dealer.status === 'Pending' ? (
                                        <button
                                            onClick={() => approveDealer(dealer.id)}
                                            className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                            title="Approve Application"
                                        >
                                            <UserCheck size={18} />
                                        </button>
                                    ) : (
                                        <button
                                            onClick={() => blockDealer(dealer.id)}
                                            className={`p-2 rounded-lg transition-colors ${dealer.status === 'Active' ? 'text-red-500 hover:bg-red-50' : 'text-green-500 hover:bg-green-50'
                                                }`}
                                            title={dealer.status === 'Active' ? 'Block Dealer' : 'Activate Dealer'}
                                        >
                                            {dealer.status === 'Active' ? <ShieldAlert size={18} /> : <UserCheck size={18} />}
                                        </button>
                                    )}
                                        <button
                                            onClick={() => { setDeleteTarget(dealer); setShowDeleteConfirm(true); }}
                                            className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg transition-colors"
                                            title="Delete Dealer"
                                        >
                                            <Trash2 size={18} />
                                        </button>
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
                        <CreateDealerForm onCancel={() => setShowCreate(false)} onCreate={(payload) => { addDealer(payload); setShowCreate(false); }} />
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {showDeleteConfirm && deleteTarget && (
                <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/50">
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-sm p-6 transform transition-all">
                        <h4 className="text-lg font-semibold">Confirm Delete</h4>
                        <p className="text-sm text-gray-600 mt-2">Are you sure you want to delete <strong>{deleteTarget.name}</strong>? This action cannot be undone.</p>
                        <div className="mt-4 flex justify-end gap-2">
                            <button onClick={() => { setShowDeleteConfirm(false); setDeleteTarget(null); }} className="px-3 py-2 bg-gray-100 rounded">Cancel</button>
                            <button onClick={() => { deleteDealer(deleteTarget.id); setShowDeleteConfirm(false); setDeleteTarget(null); }} className="px-3 py-2 bg-red-600 text-white rounded">Delete</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const CreateDealerForm = ({ onCancel, onCreate }) => {
    const [name, setName] = useState('');
    const [location, setLocation] = useState('');
    const [orders, setOrders] = useState(0);
    const [performance, setPerformance] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name) return alert('Name is required');
        const payload = { id: Date.now(), name, location, orders: Number(orders || 0), performance, status: 'Active' };
        onCreate(payload);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-3">
            <div>
                <label className="text-sm text-gray-700">Name</label>
                <input value={name} onChange={e => setName(e.target.value)} className="w-full mt-1 p-2 border rounded" />
            </div>
            <div>
                <label className="text-sm text-gray-700">Location</label>
                <input value={location} onChange={e => setLocation(e.target.value)} className="w-full mt-1 p-2 border rounded" />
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

export default DealerManagement;