import React from 'react';
import { Outlet } from 'react-router-dom';
import WarehouseSidebar from '../../components/warehouse/WarehouseSidebar';
import WarehouseNavbar from '../../components/warehouse/WarehouseNavbar';
import { WarehouseProvider } from '../../context/WarehouseContext';

const WarehouseLayout = () => {
    return (
        <WarehouseProvider>
            <div className="min-h-screen bg-gray-50 flex relative overflow-hidden">
                {/* Animated blobs */}
                <div className="absolute inset-0 pointer-events-none z-0">
                    <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-indigo-300/20 rounded-full blur-3xl animate-blob" />
                    <div className="absolute top-40 -right-32 w-[500px] h-[500px] bg-blue-300/20 rounded-full blur-3xl animate-blob animation-delay-2000" />
                    <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-cyan-300/10 rounded-full blur-3xl animate-blob animation-delay-4000" />
                </div>

                <div className="relative z-20 h-screen">
                    <WarehouseSidebar />
                </div>

                <div className="flex-1 flex flex-col ml-64 relative z-10">
                    <WarehouseNavbar />
                    <main className="flex-1 p-6 mt-16 overflow-y-auto">
                        <Outlet />
                    </main>
                </div>
            </div>
        </WarehouseProvider>
    );
};

export default WarehouseLayout;
