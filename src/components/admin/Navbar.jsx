import React from 'react';
import { Bell, User } from 'lucide-react';

const AdminNavbar = () => {
    return (
        <header className="bg-white shadow-sm h-16 flex items-center justify-between px-6 fixed top-0 right-0 left-64 z-10">
            <div className="text-xl font-semibold text-gray-800">
                Admin Panel
            </div>

            <div className="flex items-center space-x-4">
                <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full relative">
                    <Bell size={20} />
                    <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
                </button>

                <div className="flex items-center space-x-3 border-l pl-4 border-gray-200">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-medium text-gray-900">Admin User</p>
                        <p className="text-xs text-gray-500">Super Admin</p>
                    </div>
                    <div className="h-10 w-10 bg-teal-100 rounded-full flex items-center justify-center text-teal-600">
                        <User size={20} />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default AdminNavbar;