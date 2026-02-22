import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Lock, Edit3, Save, X, CheckCircle, Building } from 'lucide-react';
import { useDealerOrders } from '../../context/DealerOrdersContext';

const DealerProfile = () => {
    const { dealerProfile, updateProfile } = useDealerOrders();
    const [editing, setEditing] = useState(false);
    const [formData, setFormData] = useState(dealerProfile);
    const [toast, setToast] = useState(null);

    const [pwData, setPwData] = useState({ current: '', newPw: '', confirm: '' });
    const [pwError, setPwError] = useState('');

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSave = () => {
        updateProfile(formData);
        setEditing(false);
        setToast('Profile updated successfully!');
        setTimeout(() => setToast(null), 3000);
    };

    const handleCancel = () => {
        setFormData(dealerProfile);
        setEditing(false);
    };

    const handlePwChange = () => {
        if (!pwData.current || !pwData.newPw || !pwData.confirm) {
            setPwError('All password fields are required.');
            return;
        }
        if (pwData.newPw !== pwData.confirm) {
            setPwError('New password and confirmation do not match.');
            return;
        }
        if (pwData.newPw.length < 8) {
            setPwError('New password must be at least 8 characters.');
            return;
        }
        setPwError('');
        setPwData({ current: '', newPw: '', confirm: '' });
        setToast('Password changed successfully! (UI only)');
        setTimeout(() => setToast(null), 3000);
    };

    const initials = formData.businessName
        ?.split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2) || 'D';

    const fields = [
        { key: 'businessName', label: 'Business Name', icon: <Building size={16} />, type: 'text' },
        { key: 'email', label: 'Email Address', icon: <Mail size={16} />, type: 'email' },
        { key: 'phone', label: 'Phone Number', icon: <Phone size={16} />, type: 'text' },
        { key: 'address', label: 'Business Address', icon: <MapPin size={16} />, type: 'text' },
    ];

    return (
        <div className="space-y-6 max-w-3xl">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-gray-800">Profile Management</h2>
                <p className="text-gray-500 text-sm mt-1">View and manage your dealer account details</p>
            </div>

            {/* Profile Card */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                {/* Header band */}
                <div className="bg-gradient-to-r from-teal-600 via-emerald-600 to-teal-700 px-6 py-8 relative overflow-hidden">
                    <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full" />
                    <div className="flex items-center gap-5 relative z-10">
                        <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-sm border-2 border-white/30 flex items-center justify-center text-white text-3xl font-black shadow-lg">
                            {initials}
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white">{formData.businessName}</h3>
                            <p className="text-teal-100 text-sm">{formData.email}</p>
                            <span className="inline-flex items-center gap-1.5 mt-2 px-2.5 py-1 bg-white/20 rounded-full text-xs text-white font-semibold">
                                <User size={12} /> Dealer Account
                            </span>
                        </div>
                    </div>
                </div>

                {/* Info Fields */}
                <div className="p-6">
                    <div className="flex items-center justify-between mb-5">
                        <h4 className="font-bold text-gray-700">Business Information</h4>
                        {!editing ? (
                            <button
                                onClick={() => setEditing(true)}
                                className="inline-flex items-center gap-2 px-4 py-2 bg-teal-50 text-teal-700 border border-teal-200 rounded-xl text-sm font-semibold hover:bg-teal-100 transition-colors"
                            >
                                <Edit3 size={15} /> Edit Profile
                            </button>
                        ) : (
                            <div className="flex gap-2">
                                <button
                                    onClick={handleCancel}
                                    className="inline-flex items-center gap-2 px-4 py-2 border border-gray-200 text-gray-600 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors"
                                >
                                    <X size={15} /> Cancel
                                </button>
                                <button
                                    onClick={handleSave}
                                    className="inline-flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-xl text-sm font-semibold hover:bg-teal-700 transition-colors shadow-sm"
                                >
                                    <Save size={15} /> Save Changes
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {fields.map(({ key, label, icon, type }) => (
                            <div key={key} className={key === 'address' ? 'sm:col-span-2' : ''}>
                                <label className="block text-xs font-semibold text-gray-500 mb-1.5 flex items-center gap-1.5">
                                    <span className="text-teal-500">{icon}</span>
                                    {label}
                                </label>
                                {editing ? (
                                    <input
                                        type={type}
                                        name={key}
                                        value={formData[key] || ''}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm text-gray-800 bg-white"
                                    />
                                ) : (
                                    <div className="px-4 py-2.5 rounded-xl bg-gray-50 text-sm text-gray-800 border border-gray-100">
                                        {formData[key] || <span className="text-gray-300">—</span>}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Change Password Card */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100 p-6">
                <h4 className="font-bold text-gray-700 flex items-center gap-2 mb-5">
                    <Lock size={18} className="text-teal-500" />
                    Change Password
                </h4>

                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-semibold text-gray-500 mb-1.5">Current Password</label>
                        <input
                            type="password"
                            value={pwData.current}
                            onChange={(e) => setPwData(p => ({ ...p, current: e.target.value }))}
                            placeholder="Enter current password"
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                        />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-gray-500 mb-1.5">New Password</label>
                            <input
                                type="password"
                                value={pwData.newPw}
                                onChange={(e) => setPwData(p => ({ ...p, newPw: e.target.value }))}
                                placeholder="Min. 8 characters"
                                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-gray-500 mb-1.5">Confirm Password</label>
                            <input
                                type="password"
                                value={pwData.confirm}
                                onChange={(e) => setPwData(p => ({ ...p, confirm: e.target.value }))}
                                placeholder="Re-enter new password"
                                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                            />
                        </div>
                    </div>

                    {pwError && (
                        <p className="text-red-500 text-sm font-medium">{pwError}</p>
                    )}

                    <button
                        onClick={handlePwChange}
                        className="px-6 py-2.5 bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-xl text-sm font-semibold hover:from-teal-600 hover:to-emerald-600 transition-all shadow-sm"
                    >
                        Update Password
                    </button>
                </div>
            </div>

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

export default DealerProfile;
