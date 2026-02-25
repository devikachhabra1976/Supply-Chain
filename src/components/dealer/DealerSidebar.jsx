import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    FileText,
    User,
    LogOut,
    Palette
} from 'lucide-react';

const DealerSidebar = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const menuItems = [
        { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/dealer-dashboard' },
        { name: 'View Products', icon: <Package size={20} />, path: '/dealer/products' },
        { name: 'My Orders', icon: <ShoppingCart size={20} />, path: '/dealer/orders' },
        { name: 'Invoices', icon: <FileText size={20} />, path: '/dealer/invoices' },
        { name: 'Profile', icon: <User size={20} />, path: '/dealer/profile' },
    ];

    const handleLogout = () => {
        localStorage.removeItem('loggedInUser');
        navigate('/login');
    };

    const isActive = (path) => {
        if (path === '/dealer-dashboard') {
            return location.pathname === '/dealer-dashboard';
        }
        return location.pathname.startsWith(path);
    };

    return (
        <div className="h-screen w-64 bg-gray-900 text-white flex flex-col fixed left-0 top-0 overflow-y-auto">
            {/* Logo */}
            <div className="p-6 border-b border-gray-800">
                <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 shadow-lg shadow-teal-500/30">
                        <Palette size={22} className="text-white" />
                    </div>
                    <div>
                        <h1 className="text-lg font-bold bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
                            PaintCo SCM
                        </h1>
                        <p className="text-xs text-gray-400">Dealer Portal</p>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-1">
                {menuItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive(item.path)
                                ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white shadow-lg shadow-teal-500/25'
                                : 'text-gray-400 hover:bg-gray-800 hover:text-white hover:translate-x-1'
                            }`}
                    >
                        <span className={isActive(item.path) ? 'text-white' : ''}>{item.icon}</span>
                        <span className="font-medium">{item.name}</span>
                    </Link>
                ))}
            </nav>

            {/* Logout */}
            <div className="p-4 border-t border-gray-800">
                <button
                    onClick={handleLogout}
                    className="flex items-center space-x-3 px-4 py-3 w-full text-left text-red-400 hover:bg-gray-800 hover:text-red-300 rounded-xl transition-all duration-200 group"
                >
                    <LogOut size={20} className="group-hover:-translate-x-0.5 transition-transform" />
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </div>
    );
};

export default DealerSidebar;
