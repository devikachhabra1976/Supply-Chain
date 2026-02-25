import React, { useState } from 'react';
import { Search, Filter, ShoppingCart, Package, AlertCircle, X, CheckCircle } from 'lucide-react';
import { useDealerOrders } from '../../context/DealerOrdersContext';

const categoryColors = {
    Interior: 'bg-blue-100 text-blue-700',
    Exterior: 'bg-green-100 text-green-700',
    Primer: 'bg-orange-100 text-orange-700',
    Enamel: 'bg-purple-100 text-purple-700',
};

const DealerProducts = () => {
    const { products, placeOrder } = useDealerOrders();
    const [search, setSearch] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('All');
    const [modalProduct, setModalProduct] = useState(null);
    const [qty, setQty] = useState(1);
    const [toast, setToast] = useState(null);
    const [orderError, setOrderError] = useState('');

    const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

    const filtered = products.filter(p => {
        const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
            p.sku.toLowerCase().includes(search.toLowerCase());
        const matchCat = categoryFilter === 'All' || p.category === categoryFilter;
        return matchSearch && matchCat;
    });

    const openModal = (product) => {
        setModalProduct(product);
        setQty(1);
        setOrderError('');
    };

    const closeModal = () => {
        setModalProduct(null);
        setQty(1);
        setOrderError('');
    };

    const handlePlaceOrder = () => {
        if (qty < 1) { setOrderError('Quantity must be at least 1.'); return; }
        if (qty > modalProduct.stock) {
            setOrderError(`Only ${modalProduct.stock} units available in stock.`);
            return;
        }
        placeOrder(modalProduct, Number(qty));
        closeModal();
        setToast({ type: 'success', message: `Order placed for ${modalProduct.name}!` });
        setTimeout(() => setToast(null), 3000);
    };

    const totalPrice = modalProduct ? modalProduct.price * qty : 0;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">View Products</h2>
                    <p className="text-gray-500 text-sm mt-1">Browse the available paint catalog and place orders</p>
                </div>
                <span className="bg-teal-50 text-teal-700 text-sm font-semibold px-3 py-1.5 rounded-full border border-teal-200 self-start sm:self-auto">
                    {filtered.length} products
                </span>
            </div>

            {/* Search & Filter */}
            <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                    <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search by product name or SKU..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white/80 text-sm"
                    />
                </div>
                <div className="relative sm:w-48">
                    <Filter size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <select
                        value={categoryFilter}
                        onChange={(e) => setCategoryFilter(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white/80 text-sm appearance-none cursor-pointer"
                    >
                        {categories.map(c => <option key={c}>{c}</option>)}
                    </select>
                </div>
            </div>

            {/* Product Grid */}
            {filtered.length === 0 ? (
                <div className="text-center py-16">
                    <Package size={48} className="text-gray-200 mx-auto mb-4" />
                    <p className="text-gray-400 font-medium">No products found</p>
                    <p className="text-gray-300 text-sm">Try adjusting your search or filter</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                    {filtered.map((product) => (
                        <div
                            key={product.id}
                            className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 overflow-hidden"
                        >
                            {/* Color accent top */}
                            <div className={`h-1.5 w-full bg-gradient-to-r ${product.category === 'Interior' ? 'from-blue-400 to-blue-600' :
                                    product.category === 'Exterior' ? 'from-green-400 to-green-600' :
                                        product.category === 'Primer' ? 'from-orange-400 to-orange-600' :
                                            'from-purple-400 to-purple-600'
                                }`} />

                            <div className="p-5">
                                <div className="flex items-start justify-between mb-3">
                                    <div>
                                        <h3 className="font-bold text-gray-800 text-base">{product.name}</h3>
                                        <p className="text-xs text-gray-400 font-mono mt-0.5">{product.sku}</p>
                                    </div>
                                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${categoryColors[product.category] || 'bg-gray-100 text-gray-600'}`}>
                                        {product.category}
                                    </span>
                                </div>

                                <div className="grid grid-cols-2 gap-3 mb-4">
                                    <div className="bg-gray-50 rounded-xl p-3">
                                        <p className="text-xs text-gray-400 mb-0.5">Price</p>
                                        <p className="font-bold text-gray-800">₹{product.price.toLocaleString('en-IN')}</p>
                                        <p className="text-xs text-gray-400">per unit</p>
                                    </div>
                                    <div className={`rounded-xl p-3 ${product.stock === 0 ? 'bg-red-50' : product.stock < 50 ? 'bg-amber-50' : 'bg-emerald-50'}`}>
                                        <p className="text-xs text-gray-400 mb-0.5">Stock</p>
                                        <p className={`font-bold ${product.stock === 0 ? 'text-red-600' : product.stock < 50 ? 'text-amber-600' : 'text-emerald-600'}`}>
                                            {product.stock}
                                        </p>
                                        <p className={`text-xs ${product.stock === 0 ? 'text-red-400' : product.stock < 50 ? 'text-amber-400' : 'text-emerald-400'}`}>
                                            {product.stock === 0 ? 'Out of stock' : product.stock < 50 ? 'Low stock' : 'Available'}
                                        </p>
                                    </div>
                                </div>

                                <button
                                    onClick={() => openModal(product)}
                                    disabled={product.stock === 0}
                                    className={`w-full py-2.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200 ${product.stock === 0
                                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                            : 'bg-gradient-to-r from-teal-500 to-emerald-500 text-white hover:from-teal-600 hover:to-emerald-600 shadow-sm hover:shadow-teal-500/25 hover:-translate-y-0.5'
                                        }`}
                                >
                                    <ShoppingCart size={16} />
                                    {product.stock === 0 ? 'Out of Stock' : 'Place Order'}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Toast Notification */}
            {toast && (
                <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-2xl shadow-xl text-white ${toast.type === 'success' ? 'bg-emerald-600' : 'bg-red-600'
                    }`}>
                    <CheckCircle size={20} />
                    <span className="font-semibold text-sm">{toast.message}</span>
                </div>
            )}

            {/* Place Order Modal */}
            {modalProduct && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
                        {/* Modal Header */}
                        <div className="bg-gradient-to-r from-teal-500 to-emerald-600 px-6 py-5 text-white">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="text-lg font-bold">Place Order</h3>
                                    <p className="text-teal-100 text-sm mt-0.5">{modalProduct.name}</p>
                                </div>
                                <button onClick={closeModal} className="p-1 hover:bg-white/20 rounded-lg transition-colors">
                                    <X size={20} />
                                </button>
                            </div>
                        </div>

                        <div className="p-6 space-y-4">
                            {/* Product Info */}
                            <div className="grid grid-cols-3 gap-3 text-sm">
                                <div className="bg-gray-50 rounded-xl p-3 text-center">
                                    <p className="text-gray-400 text-xs">Category</p>
                                    <p className="font-semibold text-gray-700 mt-0.5">{modalProduct.category}</p>
                                </div>
                                <div className="bg-gray-50 rounded-xl p-3 text-center">
                                    <p className="text-gray-400 text-xs">Unit Price</p>
                                    <p className="font-semibold text-gray-700 mt-0.5">₹{modalProduct.price.toLocaleString('en-IN')}</p>
                                </div>
                                <div className="bg-gray-50 rounded-xl p-3 text-center">
                                    <p className="text-gray-400 text-xs">Available</p>
                                    <p className="font-semibold text-emerald-600 mt-0.5">{modalProduct.stock} units</p>
                                </div>
                            </div>

                            {/* Quantity Input */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Quantity (units)
                                </label>
                                <input
                                    type="number"
                                    min={1}
                                    max={modalProduct.stock}
                                    value={qty}
                                    onChange={(e) => {
                                        setQty(Number(e.target.value));
                                        setOrderError('');
                                    }}
                                    className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 text-sm ${orderError ? 'border-red-400 focus:ring-red-400' : 'border-gray-200 focus:ring-teal-500'
                                        }`}
                                />
                                {orderError && (
                                    <div className="flex items-center gap-2 mt-2 text-red-600 text-sm">
                                        <AlertCircle size={15} />
                                        <span>{orderError}</span>
                                    </div>
                                )}
                            </div>

                            {/* Auto-calculated total */}
                            <div className="bg-teal-50 rounded-xl p-4 border border-teal-100">
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600 text-sm font-medium">Total Price</span>
                                    <span className="text-2xl font-bold text-teal-700">
                                        ₹{(totalPrice).toLocaleString('en-IN')}
                                    </span>
                                </div>
                                <p className="text-teal-500 text-xs mt-1">{qty} units × ₹{modalProduct.price.toLocaleString('en-IN')}</p>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-3 pt-1">
                                <button
                                    onClick={closeModal}
                                    className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-600 font-semibold text-sm hover:bg-gray-50 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handlePlaceOrder}
                                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-semibold text-sm hover:from-teal-600 hover:to-emerald-600 transition-all shadow-sm"
                                >
                                    Confirm Order
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DealerProducts;
