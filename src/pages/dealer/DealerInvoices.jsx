import React, { useState } from 'react';
import { FileText, Download, CheckCircle, AlertCircle } from 'lucide-react';
import { useDealerOrders } from '../../context/DealerOrdersContext';

const DealerInvoices = () => {
    const { invoices } = useDealerOrders();
    const [toastMsg, setToastMsg] = useState(null);
    const [filterPayment, setFilterPayment] = useState('All');

    const filters = ['All', 'Paid', 'Unpaid'];

    const filtered = filterPayment === 'All'
        ? invoices
        : invoices.filter(inv => inv.paymentStatus === filterPayment);

    const handleDownload = (inv) => {
        setToastMsg(`Invoice ${inv.id} download initiated!`);
        setTimeout(() => setToastMsg(null), 3000);
    };

    const totalPaid = invoices.filter(i => i.paymentStatus === 'Paid').reduce((s, i) => s + i.amount, 0);
    const totalUnpaid = invoices.filter(i => i.paymentStatus === 'Unpaid').reduce((s, i) => s + i.amount, 0);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-gray-800">Invoices & Payment History</h2>
                <p className="text-gray-500 text-sm mt-1">View and download your purchase invoices</p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white/80 rounded-2xl border border-gray-100 shadow-sm p-4">
                    <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Total Invoices</p>
                    <p className="text-3xl font-bold text-gray-800 mt-1">{invoices.length}</p>
                </div>
                <div className="bg-emerald-50 rounded-2xl border border-emerald-100 shadow-sm p-4">
                    <p className="text-emerald-500 text-xs font-semibold uppercase tracking-wider">Total Paid</p>
                    <p className="text-3xl font-bold text-emerald-700 mt-1">₹{totalPaid.toLocaleString('en-IN')}</p>
                </div>
                <div className="bg-red-50 rounded-2xl border border-red-100 shadow-sm p-4">
                    <p className="text-red-400 text-xs font-semibold uppercase tracking-wider">Total Pending</p>
                    <p className="text-3xl font-bold text-red-600 mt-1">₹{totalUnpaid.toLocaleString('en-IN')}</p>
                </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex gap-2">
                {filters.map(f => (
                    <button
                        key={f}
                        onClick={() => setFilterPayment(f)}
                        className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all ${filterPayment === f
                                ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                                : 'bg-white text-gray-500 border-gray-200 hover:border-teal-300 hover:text-teal-600'
                            }`}
                    >
                        {f}
                    </button>
                ))}
            </div>

            {/* Invoice Table */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                {filtered.length === 0 ? (
                    <div className="py-16 text-center">
                        <FileText size={48} className="text-gray-200 mx-auto mb-4" />
                        <p className="text-gray-400 font-medium">No invoices found</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="bg-gray-50/80">
                                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Invoice ID</th>
                                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Order ID</th>
                                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Product</th>
                                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Amount</th>
                                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Payment</th>
                                    <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {filtered.map((inv) => (
                                    <tr key={inv.id} className="hover:bg-gray-50/60 transition-colors">
                                        <td className="px-6 py-4 font-mono text-xs font-bold text-teal-600">{inv.id}</td>
                                        <td className="px-6 py-4 font-mono text-xs text-gray-500">{inv.orderId}</td>
                                        <td className="px-6 py-4 font-medium text-gray-800">{inv.product}</td>
                                        <td className="px-6 py-4 font-bold text-gray-800">₹{inv.amount.toLocaleString('en-IN')}</td>
                                        <td className="px-6 py-4 text-gray-500 text-xs">{inv.date}</td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${inv.paymentStatus === 'Paid'
                                                    ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                                                    : 'bg-red-100 text-red-700 border border-red-200'
                                                }`}>
                                                {inv.paymentStatus === 'Paid' ? <CheckCircle size={12} /> : <AlertCircle size={12} />}
                                                {inv.paymentStatus}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <button
                                                onClick={() => handleDownload(inv)}
                                                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-teal-50 text-teal-700 border border-teal-200 rounded-lg text-xs font-semibold hover:bg-teal-100 transition-colors"
                                            >
                                                <Download size={13} />
                                                Download
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Toast */}
            {toastMsg && (
                <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-2xl shadow-xl bg-teal-600 text-white">
                    <Download size={20} />
                    <span className="font-semibold text-sm">{toastMsg}</span>
                </div>
            )}
        </div>
    );
};

export default DealerInvoices;
