import React, { useMemo, useState } from 'react';
import { Users, Package, ShoppingCart, AlertTriangle, Layers, MapPin, TrendingUp } from 'lucide-react';
import { productsMock, warehousesMock } from '../../mockData';
import { useDealers } from '../../context/DealersContext';
import { useOrders } from '../../context/OrdersContext';

const Dashboard = () => {
    // Use shared dealers state from context
    const { dealers, approveDealer, rejectDealer, blockDealer, totalDealers } = useDealers();
    const [products] = useState(productsMock);
    const { orders } = useOrders();
    const [warehouses] = useState(warehousesMock);

    // Top-level stats
    // totalDealers comes from context
    const totalProducts = useMemo(() => products.length, [products]);
    const pendingB2B = useMemo(() => orders.filter(o => o.type === 'B2B' && o.status === 'Pending').length, [orders]);
    const lowStockAlerts = useMemo(() => products.filter(p => typeof p.stock === 'number' && p.stock < p.reorderLevel).length, [products]);

    // Product catalog
    const activeSKUs = useMemo(() => products.filter(p => p.status === 'Active').length, [products]);
    const discontinuedSKUs = useMemo(() => products.filter(p => p.status === 'Discontinued').length, [products]);
    const productCategories = useMemo(() => Array.from(new Set(products.map(p => p.category))), [products]);

    // Inventory
    const overstockItems = useMemo(() => products.filter(p => p.stock > p.overstockLimit).length, [products]);
    const warehouseStatus = useMemo(() => warehouses.map(w => {
        const pct = w.capacity > 0 ? w.stock / w.capacity : 0;
        const status = pct > 0.7 ? 'Green' : pct > 0.3 ? 'Yellow' : 'Red';
        return { ...w, pct, status };
    }), [warehouses]);

    // Dealer view
    const pendingApplications = useMemo(() => dealers.filter(d => d.status === 'Pending'), [dealers]);

    // Orders counts
    const b2cOrdersCount = useMemo(() => orders.filter(o => o.type === 'B2C').length, [orders]);
    const b2bOrdersCount = useMemo(() => orders.filter(o => o.type === 'B2B').length, [orders]);

    // approveDealer / rejectDealer are provided by context

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Admin Dashboard</h2>

            {/* Top Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
                    <div className="p-4 rounded-full bg-teal-100">
                        <Users className="text-teal-600" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 font-medium">Total Dealers</p>
                        <h3 className="text-2xl font-bold text-gray-800">{totalDealers}</h3>
                    </div>
                </div>
                <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
                    <div className="p-4 rounded-full bg-purple-100">
                        <Package className="text-purple-600" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 font-medium">Total Products (SKUs)</p>
                        <h3 className="text-2xl font-bold text-gray-800">{totalProducts}</h3>
                    </div>
                </div>
                <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
                    <div className="p-4 rounded-full bg-emerald-100">
                        <ShoppingCart className="text-emerald-600" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 font-medium">Pending Orders (B2B)</p>
                        <h3 className="text-2xl font-bold text-gray-800">{pendingB2B}</h3>
                    </div>
                </div>
                <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
                    <div className="p-4 rounded-full bg-red-100">
                        <AlertTriangle className="text-red-600" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 font-medium">Low Stock Alerts</p>
                        <h3 className="text-2xl font-bold text-gray-800">{lowStockAlerts}</h3>
                    </div>
                </div>
            </div>

            {/* Detailed Views Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* Product Catalog View */}
                <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-100 p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                            <Layers size={20} className="text-purple-500" />
                            Product Catalog View
                        </h3>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-gray-50 p-4 rounded-lg">
                            <p className="text-gray-500 text-sm">Active SKUs</p>
                            <p className="text-xl font-bold text-gray-800">{activeSKUs}</p>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg">
                            <p className="text-gray-500 text-sm">Discontinued</p>
                            <p className="text-xl font-bold text-gray-800">{discontinuedSKUs}</p>
                        </div>
                    </div>
                    <div className="mt-4">
                        <p className="text-sm text-gray-600">Product Categories: {productCategories.join(', ')}</p>
                    </div>
                </div>

                {/* Inventory View */}
                <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-100 p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                            <Package size={20} className="text-blue-500" />
                            Inventory View
                        </h3>
                    </div>
                    <div className="space-y-3">
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Overstock Items</span>
                            <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded text-xs font-medium">{overstockItems} Items</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Warehouse Status</span>
                            <div className="flex gap-2">
                                {warehouseStatus.map((w, i) => (
                                    <span key={i} title={`${w.name} (${Math.round(w.pct * 100)}%)`} className={`w-3 h-3 rounded-full ${w.status === 'Green' ? 'bg-green-500' : w.status === 'Yellow' ? 'bg-yellow-400' : 'bg-red-500'}`}></span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Dealer View */}
                <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-100 p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                            <MapPin size={20} className="text-teal-500" />
                            Dealer View
                        </h3>
                    </div>
                    <div className="space-y-4">
                        <div>
                            <p className="font-medium text-gray-800">Pending Applications</p>
                            <p className="text-xs text-gray-500">Requires Approval</p>
                        </div>
                        {pendingApplications.length === 0 ? (
                            <div className="p-3 bg-gray-50 rounded-lg text-sm text-gray-500">No pending dealer applications</div>
                        ) : (
                            pendingApplications.map(d => (
                                <div key={d.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <div>
                                        <p className="font-medium text-gray-800">{d.name}</p>
                                        <p className="text-xs text-gray-500">{d.region || 'Region N/A'}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <button onClick={() => approveDealer(d.id)} className="px-3 py-1 bg-green-100 text-green-700 rounded text-sm">Approve</button>
                                        <button onClick={() => rejectDealer(d.id)} className="px-3 py-1 bg-red-100 text-red-700 rounded text-sm">Reject</button>
                                    </div>
                                </div>
                            ))
                        )}

                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div>
                                <p className="font-medium text-gray-800">Top Performing Region</p>
                            </div>
                            <span className="text-gray-700 font-medium">North-East</span>
                        </div>
                    </div>
                </div>

                {/* Customer Order View (B2C) */}
                <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-100 p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                            <TrendingUp size={20} className="text-emerald-500" />
                            Customer View (B2C)
                        </h3>
                        <span className="text-xs text-gray-400 uppercase tracking-wider">Read Only</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-4 bg-emerald-50 rounded-lg border border-emerald-100">
                            <p className="text-3xl font-bold text-emerald-600">{b2cOrdersCount}</p>
                            <p className="text-sm text-emerald-800 mt-1">Customer &rarr; Dealer Orders</p>
                        </div>
                        <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-100">
                            <p className="text-3xl font-bold text-blue-600">{b2bOrdersCount}</p>
                            <p className="text-sm text-blue-800 mt-1">Dealer &rarr; Company Orders</p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Dashboard;