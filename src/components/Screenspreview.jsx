import React, { useState } from 'react';

const ScreensPreview = () => {
  const [activeTab, setActiveTab] = useState('admin');

  const screens = {
    admin: {
      id: 'admin',
      title: 'Admin Dashboard',
      description: 'Comprehensive overview of your entire paint supply network',
      role: 'admin',
    },
    dealer: {
      id: 'dealer',
      title: 'Dealer Portal',
      description: 'Manage inventory, place orders, and track shipments',
      role: 'dealer',
    },
    buyer: {
      id: 'buyer',
      title: 'Buyer Interface',
      description: 'Browse, search, and purchase paint with real-time availability',
      role: 'buyer',
    },
  };

  const renderPreview = (role) => {
    switch (role) {
      case 'admin':
        return (
          <div className="space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <h4 className="font-bold text-slate-900">Network Overview</h4>
              <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full font-medium">
                Live
              </span>
            </div>

            {/* Dashboard cards */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Total Warehouses', value: '12', icon: '🏭' },
                { label: 'Active Dealers', value: '247', icon: '🏪' },
                { label: 'Pending Orders', value: '524', icon: '📦' },
                { label: 'Stock Health', value: '94%', icon: '📊' },
              ].map((card, i) => (
                <div key={i} className="bg-white border border-slate-200 rounded-lg p-3">
                  <div className="text-2xl mb-1">{card.icon}</div>
                  <p className="text-xs text-slate-500 mb-1">{card.label}</p>
                  <p className="text-lg font-bold text-slate-900">{card.value}</p>
                </div>
              ))}
            </div>

            {/* Table preview */}
            <div className="bg-white border border-slate-200 rounded-lg p-4 mt-4">
              <p className="text-xs font-semibold text-slate-600 mb-3">
                Recent Movements
              </p>
              <div className="space-y-2">
                {[
                  { from: 'Warehouse A', to: 'Dealer 42', qty: '500L', status: '✓' },
                  { from: 'Warehouse C', to: 'Dealer 18', qty: '300L', status: '⏱' },
                  { from: 'Warehouse B', to: 'Dealer 7', qty: '200L', status: '✓' },
                ].map((row, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between text-xs p-2 bg-slate-50 rounded border border-slate-100"
                  >
                    <span className="font-medium text-slate-900">
                      {row.from} → {row.to}
                    </span>
                    <span className="text-slate-500">{row.qty}</span>
                    <span>{row.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'dealer':
        return (
          <div className="space-y-4">
            {/* Quick actions */}
            <div className="flex gap-2 pb-4 border-b border-slate-200">
              <button className="text-xs px-3 py-2 bg-teal-100 text-teal-700 rounded font-medium hover:bg-teal-200 transition-colors">
                + New Order
              </button>
              <button className="text-xs px-3 py-2 bg-slate-100 text-slate-700 rounded font-medium hover:bg-slate-200 transition-colors">
                Inventory
              </button>
            </div>

            {/* Inventory summary */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-600">
                Your Stock Levels
              </p>
              {[
                { name: 'Premium Matte White', qty: 450, low: false },
                { name: 'Glossy Emerald Green', qty: 120, low: true },
                { name: 'Velvet Navy Blue', qty: 280, low: false },
              ].map((item, i) => (
                <div key={i} className="bg-white border border-slate-200 rounded p-3">
                  <div className="flex justify-between items-start mb-2">
                    <p className="text-xs font-medium text-slate-900">
                      {item.name}
                    </p>
                    <span
                      className={`text-xs font-bold ${
                        item.low ? 'text-coral-600' : 'text-green-600'
                      }`}
                    >
                      {item.qty}L
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-1.5">
                    <div
                      className={`h-full rounded-full ${
                        item.low ? 'bg-coral-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${(item.qty / 500) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Recent orders */}
            <div className="bg-white border border-slate-200 rounded-lg p-3 mt-4">
              <p className="text-xs font-semibold text-slate-600 mb-2">
                Recent Orders
              </p>
              <div className="space-y-1">
                {[
                  { id: '#ORD-2024-001', date: 'Jan 15', status: 'Delivered' },
                  { id: '#ORD-2024-002', date: 'Jan 14', status: 'In Transit' },
                ].map((order, i) => (
                  <div key={i} className="flex justify-between text-xs p-1.5">
                    <span className="font-medium text-slate-900">
                      {order.id}
                    </span>
                    <span className="text-slate-500">{order.date}</span>
                    <span
                      className={`font-medium ${
                        order.status === 'Delivered'
                          ? 'text-green-600'
                          : 'text-purple-600'
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'buyer':
        return (
          <div className="space-y-4">
            {/* Search bar */}
            <input
              type="text"
              placeholder="Search colors, brands..."
              disabled
              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-xs bg-white"
            />

            {/* Filters */}
            <div className="flex gap-2 pb-4 border-b border-slate-200">
              <button className="text-xs px-2 py-1.5 bg-teal-100 text-teal-700 rounded font-medium">
                All Colors
              </button>
              <button className="text-xs px-2 py-1.5 bg-slate-100 text-slate-700 rounded">
                Finishes
              </button>
              <button className="text-xs px-2 py-1.5 bg-slate-100 text-slate-700 rounded">
                Brands
              </button>
            </div>

            {/* Products */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { name: 'Pristine White', brand: 'Premium Paints', avail: 'In Stock', color: 'bg-white' },
                { name: 'Ocean Blue', brand: 'Premium Paints', avail: 'Low Stock', color: 'bg-blue-400' },
                { name: 'Forest Green', brand: 'EcoColor', avail: 'In Stock', color: 'bg-green-600' },
                { name: 'Sunset Coral', brand: 'ArtShade', avail: 'Available', color: 'bg-coral-400' },
              ].map((product, i) => (
                <div key={i} className="border border-slate-200 rounded-lg overflow-hidden">
                  <div className={`h-20 ${product.color} border-b`} />
                  <div className="p-3">
                    <p className="text-xs font-bold text-slate-900">
                      {product.name}
                    </p>
                    <p className="text-xs text-slate-500 mb-2">
                      {product.brand}
                    </p>
                    <span className="text-xs font-medium px-2 py-1 rounded bg-green-100 text-green-700">
                      {product.avail}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section className="w-full py-20 md:py-28 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            See It In Action
          </h2>
          <p className="text-lg text-slate-600">
            Explore the intuitive interfaces built for each user role.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-1/3 flex md:flex-col gap-4">
            {Object.entries(screens).map(([key, screen]) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`p-6 rounded-xl text-left transition-all ${
                  activeTab === key
                    ? 'bg-white border-2 border-teal-500 shadow-lg'
                    : 'bg-white border border-slate-200'
                }`}
              >
                <h3 className="font-bold text-slate-900 mb-2">
                  {screen.title}
                </h3>
                <p className="text-sm text-slate-600">
                  {screen.description}
                </p>
              </button>
            ))}
          </div>

          <div className="md:w-2/3 bg-white border-2 border-slate-200 rounded-2xl p-8 shadow-xl">
            {renderPreview(activeTab)}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScreensPreview;
