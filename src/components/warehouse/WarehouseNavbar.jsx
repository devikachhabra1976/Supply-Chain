import React from 'react';
import { Bell, ChevronDown } from 'lucide-react';
import { useWarehouse } from '../../context/WarehouseContext';

const WarehouseNavbar = () => {
    const { profile } = useWarehouse();
    const displayName = profile?.name || 'Warehouse Manager';
    const initials = displayName
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);

    return (
        <header className="h-16 bg-white/80 backdrop-blur-xl border-b border-gray-200 fixed top-0 right-0 left-64 z-10 flex items-center justify-between px-6 shadow-sm">
            <div>
                <h2 className="text-sm font-semibold text-gray-800">Warehouse Portal</h2>
                <p className="text-xs text-gray-400">PaintCo Supply Chain Management</p>
            </div>

            <div className="flex items-center gap-4">
                <button className="relative p-2 rounded-xl text-gray-500 hover:bg-gray-100 transition-colors">
                    <Bell size={20} />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-500 rounded-full" />
                </button>

                <div className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-gray-100 cursor-pointer transition-colors">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-white font-bold text-xs shadow-sm">
                        {initials}
                    </div>
                    <div className="hidden sm:block">
                        <p className="text-sm font-semibold text-gray-800 leading-none">{displayName}</p>
                        <p className="text-xs text-gray-400 mt-0.5">Warehouse Manager</p>
                    </div>
                    <ChevronDown size={16} className="text-gray-400" />
                </div>
            </div>
        </header>
    );
};

export default WarehouseNavbar;
