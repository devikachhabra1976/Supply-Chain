import React, { useMemo, useState } from 'react';
import { Pencil, Trash2, Plus, Palette, Droplet, ToggleLeft, ToggleRight } from 'lucide-react';

const ManageProducts = () => {
    const [products, setProducts] = useState([
        { id: 1, name: 'Acrylic Emulsion', category: 'Interior', price: '$45', quantity: '500L', sku: 'PNT-001', status: 'Active' },
        { id: 2, name: 'Weather Guard', category: 'Exterior', price: '$55', quantity: '300L', sku: 'PNT-002', status: 'Active' },
        { id: 3, name: 'Gloss Enamel', category: 'Interior', price: '$35', quantity: '200L', sku: 'PNT-003', status: 'Inactive' },
        { id: 4, name: 'Primer Base', category: 'Primer', price: '$25', quantity: '800L', sku: 'PNT-004', status: 'Active' },
    ]);

    const [deleteTarget, setDeleteTarget] = useState(null);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    const handleDelete = (id) => {
        setProducts(products.filter(p => p.id !== id));
    };

    const requestDelete = (product) => { setDeleteTarget(product); setShowDeleteConfirm(true); };

    const toggleStatus = (id) => {
        setProducts(products.map(p => p.id === id ? { ...p, status: p.status === 'Active' ? 'Inactive' : 'Active' } : p));
    }

    const [showAddPaint, setShowAddPaint] = useState(false);
    const [showAddShade, setShowAddShade] = useState(false);
    const [editTarget, setEditTarget] = useState(null);

    const activeCategories = useMemo(() => Array.from(new Set(products.map(p => p.category))), [products]);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800">Product Management</h2>
                <div className="flex space-x-3">
                    <button onClick={() => setShowAddPaint(true)} className="flex items-center space-x-2 px-4 py-2 bg-white border border-teal-500 text-teal-600 rounded-lg hover:bg-teal-50 transition-all duration-200">
                        <Droplet size={18} />
                        <span>Add Paint</span>
                    </button>
                    <button onClick={() => setShowAddShade(true)} className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-teal-500 to-emerald-600 text-white rounded-lg hover:shadow-lg transition-all duration-200">
                        <Palette size={18} />
                        <span>Add Shade (SKU)</span>
                    </button>
                </div>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50/50 text-gray-600 uppercase text-xs">
                        <tr>
                            <th className="px-6 py-4">Product Name</th>
                            <th className="px-6 py-4">Category</th>
                            <th className="px-6 py-4">Price</th>
                            <th className="px-6 py-4">Quantity</th>
                            <th className="px-6 py-4">SKU Code</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {products.map((product) => (
                            <tr key={product.id} className="hover:bg-gray-50/50 transition-colors">
                                <td className="px-6 py-4 font-medium text-gray-900">{product.name}</td>
                                <td className="px-6 py-4 text-gray-600">{product.category}</td>
                                <td className="px-6 py-4 text-gray-600">{product.price}</td>
                                <td className="px-6 py-4 text-gray-600">{product.quantity}</td>
                                <td className="px-6 py-4 text-gray-500 font-mono text-sm">{product.sku}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded text-xs font-medium ${product.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                                        {product.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 flex space-x-3">
                                    <button
                                        onClick={() => toggleStatus(product.id)}
                                        className="p-2 text-gray-500 hover:text-teal-600 rounded-lg transition-colors" title={product.status === 'Active' ? 'Deactivate' : 'Activate'}>
                                        {product.status === 'Active' ? <ToggleRight size={20} className="text-teal-600" /> : <ToggleLeft size={20} />}
                                    </button>
                                    <button onClick={() => setEditTarget(product)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Edit Product">
                                        <Pencil size={18} />
                                    </button>
                                    <button
                                        onClick={() => requestDelete(product)}
                                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                        title="Delete"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Edit Modal */}
            {editTarget && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                    <div className="bg-white p-6 rounded-lg w-full max-w-md">
                        <h4 className="text-lg font-bold mb-3">Edit Product</h4>
                        <EditProductForm product={editTarget} onCancel={() => setEditTarget(null)} onSave={(payload) => {
                            setProducts(prev => prev.map(p => p.id === payload.id ? payload : p));
                            setEditTarget(null);
                        }} />
                    </div>
                </div>
            )}

            {/* Add Paint Modal */}
            {showAddPaint && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                    <div className="bg-white p-6 rounded-lg w-full max-w-md">
                        <h4 className="text-lg font-bold mb-3">Add Paint</h4>
                        <CreateProductForm onCancel={() => setShowAddPaint(false)} categories={activeCategories} onCreate={(payload) => { setProducts(prev => [{ ...payload, id: Date.now() }, ...prev]); setShowAddPaint(false); }} />
                    </div>
                </div>
            )}

            {/* Add Shade (SKU) Modal */}
            {showAddShade && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                    <div className="bg-white p-6 rounded-lg w-full max-w-md">
                        <h4 className="text-lg font-bold mb-3">Add Shade (SKU)</h4>
                        <CreateShadeForm onCancel={() => setShowAddShade(false)} categories={activeCategories} onCreate={(payload) => { setProducts(prev => [{ ...payload, id: Date.now() }, ...prev]); setShowAddShade(false); }} />
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {showDeleteConfirm && deleteTarget && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-sm p-6">
                        <h4 className="text-lg font-semibold">Confirm Delete</h4>
                        <p className="text-sm text-gray-600 mt-2">Are you sure you want to delete <strong>{deleteTarget.name}</strong>? This action cannot be undone.</p>
                        <div className="mt-4 flex justify-end gap-2">
                            <button onClick={() => { setShowDeleteConfirm(false); setDeleteTarget(null); }} className="px-3 py-2 bg-gray-100 rounded">Cancel</button>
                            <button onClick={() => { handleDelete(deleteTarget.id); setShowDeleteConfirm(false); setDeleteTarget(null); }} className="px-3 py-2 bg-red-600 text-white rounded">Delete</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const CreateProductForm = ({ onCancel, onCreate, categories = [] }) => {
    const [name, setName] = useState('');
    const [category, setCategory] = useState(categories[0] || 'Interior');
    const [price, setPrice] = useState('');
    const [quantity, setQuantity] = useState('');
    const [sku, setSku] = useState('');

    const submit = (e) => {
        e.preventDefault();
        if (!name) return alert('Name required');
        onCreate({ name, category, price: price || '$0', quantity: quantity || '0', sku: sku || `SKU-${Date.now()}`, status: 'Active' });
    };

    return (
        <form onSubmit={submit} className="space-y-3">
            <div>
                <label className="text-sm text-gray-700">Name</label>
                <input value={name} onChange={e => setName(e.target.value)} className="w-full mt-1 p-2 border rounded" />
            </div>
            <div>
                <label className="text-sm text-gray-700">Category</label>
                <select value={category} onChange={e => setCategory(e.target.value)} className="w-full mt-1 p-2 border rounded">
                    {['Interior','Exterior','Enamel','Primer', ...categories].map(c => <option key={c}>{c}</option>)}
                </select>
            </div>
            <div>
                <label className="text-sm text-gray-700">Price</label>
                <input value={price} onChange={e => setPrice(e.target.value)} className="w-full mt-1 p-2 border rounded" />
            </div>
            <div>
                <label className="text-sm text-gray-700">Quantity</label>
                <input value={quantity} onChange={e => setQuantity(e.target.value)} className="w-full mt-1 p-2 border rounded" />
            </div>
            <div>
                <label className="text-sm text-gray-700">SKU</label>
                <input value={sku} onChange={e => setSku(e.target.value)} className="w-full mt-1 p-2 border rounded" />
            </div>
            <div className="flex gap-2 justify-end">
                <button type="button" onClick={onCancel} className="px-3 py-2 bg-gray-100 rounded">Cancel</button>
                <button type="submit" className="px-3 py-2 bg-indigo-600 text-white rounded">Create</button>
            </div>
        </form>
    );
};

const CreateShadeForm = ({ onCancel, onCreate, categories = [] }) => {
    // For shades we may only need name, parent product, SKU, and status
    const [name, setName] = useState('');
    const [category, setCategory] = useState(categories[0] || 'Interior');
    const [sku, setSku] = useState('');

    const submit = (e) => {
        e.preventDefault();
        if (!name) return alert('Name required');
        onCreate({ name, category, price: '$0', quantity: '0', sku: sku || `SHADE-${Date.now()}`, status: 'Active' });
    };

    return (
        <form onSubmit={submit} className="space-y-3">
            <div>
                <label className="text-sm text-gray-700">Shade Name</label>
                <input value={name} onChange={e => setName(e.target.value)} className="w-full mt-1 p-2 border rounded" />
            </div>
            <div>
                <label className="text-sm text-gray-700">Category</label>
                <select value={category} onChange={e => setCategory(e.target.value)} className="w-full mt-1 p-2 border rounded">
                    {['Interior','Exterior','Enamel','Primer', ...categories].map(c => <option key={c}>{c}</option>)}
                </select>
            </div>
            <div>
                <label className="text-sm text-gray-700">SKU</label>
                <input value={sku} onChange={e => setSku(e.target.value)} className="w-full mt-1 p-2 border rounded" />
            </div>
            <div className="flex gap-2 justify-end">
                <button type="button" onClick={onCancel} className="px-3 py-2 bg-gray-100 rounded">Cancel</button>
                <button type="submit" className="px-3 py-2 bg-indigo-600 text-white rounded">Create Shade</button>
            </div>
        </form>
    );
};

const EditProductForm = ({ product, onCancel, onSave }) => {
    const [name, setName] = useState(product.name);
    const [price, setPrice] = useState(product.price);
    const [quantity, setQuantity] = useState(product.quantity);

    const submit = (e) => {
        e.preventDefault();
        onSave({ ...product, name, price, quantity });
    };

    return (
        <form onSubmit={submit} className="space-y-3">
            <div>
                <label className="text-sm text-gray-700">Name</label>
                <input value={name} onChange={e => setName(e.target.value)} className="w-full mt-1 p-2 border rounded" />
            </div>
            <div>
                <label className="text-sm text-gray-700">Price</label>
                <input value={price} onChange={e => setPrice(e.target.value)} className="w-full mt-1 p-2 border rounded" />
            </div>
            <div>
                <label className="text-sm text-gray-700">Quantity</label>
                <input value={quantity} onChange={e => setQuantity(e.target.value)} className="w-full mt-1 p-2 border rounded" />
            </div>
            <div className="flex gap-2 justify-end">
                <button type="button" onClick={onCancel} className="px-3 py-2 bg-gray-100 rounded">Cancel</button>
                <button type="submit" className="px-3 py-2 bg-indigo-600 text-white rounded">Save</button>
            </div>
        </form>
    );
};

export default ManageProducts;