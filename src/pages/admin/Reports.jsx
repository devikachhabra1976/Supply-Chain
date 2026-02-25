import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const Reports = () => {
    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Performance Reports</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Sales Chart Placeholder */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-64 flex flex-col justify-between">
                    <div>
                        <h3 className="text-lg font-bold text-gray-800 mb-2">Monthly Sales</h3>
                        <p className="text-gray-500 text-sm">Revenue trends over the last 6 months</p>
                    </div>
                    <div className="flex items-end space-x-2 h-32">
                        {[40, 60, 45, 75, 50, 80].map((h, i) => (
                            <div key={i} className="flex-1 bg-gradient-to-t from-teal-500 to-emerald-400 rounded-t-sm hover:from-teal-600 hover:to-emerald-500 transition-all" style={{ height: `${h}%` }}></div>
                        ))}
                    </div>
                </div>

                {/* Top Products */}
                <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-sm border border-gray-100 h-64 overflow-y-auto">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Top Selling Paints</h3>
                    <div className="space-y-4">
                        {[
                            { name: 'Acrylic Emulsion', count: '1,200 Units' },
                            { name: 'Weather Guard', count: '950 Units' },
                            { name: 'Gloss Enamel', count: '800 Units' },
                            { name: 'Primer Base', count: '600 Units' },
                        ].map((prod, i) => (
                            <div key={i} className="flex justify-between items-center p-3 bg-gray-50/50 rounded-lg">
                                <span className="font-medium text-gray-700">{prod.name}</span>
                                <span className="text-teal-600 font-bold">{prod.count}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Dealer Performance & Alerts */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 col-span-2">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Dealer Performance</h3>
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-gray-500 text-sm border-b">
                                <th className="pb-2">Dealer</th>
                                <th className="pb-2">Orders</th>
                                <th className="pb-2">Growth</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b last:border-0">
                                <td className="py-3 text-gray-800 font-medium">Color World</td>
                                <td className="py-3 text-gray-600">150</td>
                                <td className="py-3 text-green-600 flex items-center"><TrendingUp size={16} className="mr-1" /> +12%</td>
                            </tr>
                            <tr className="border-b last:border-0">
                                <td className="py-3 text-gray-800 font-medium">Urban Colors</td>
                                <td className="py-3 text-gray-600">120</td>
                                <td className="py-3 text-red-500 flex items-center"><TrendingDown size={16} className="mr-1" /> -5%</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Dispatcher Summary</h3>
                    <div className="space-y-4">
                        <div className="p-4 bg-green-50 rounded-lg border border-green-100">
                            <p className="text-green-800 font-bold text-2xl">98%</p>
                            <p className="text-green-600 text-sm">On-time Delivery</p>
                        </div>
                        <div className="p-4 bg-orange-50 rounded-lg border border-orange-100">
                            <p className="text-orange-800 font-bold text-2xl">15</p>
                            <p className="text-orange-600 text-sm">Pending Dispatches</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Reports;