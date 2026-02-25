import React from 'react';
import { Outlet } from 'react-router-dom';
import DealerSidebar from '../../components/dealer/DealerSidebar';
import DealerNavbar from '../../components/dealer/DealerNavbar';
import { DealerOrdersProvider } from '../../context/DealerOrdersContext';

const DealerLayout = () => {
    return (
        <DealerOrdersProvider>
            <div className="min-h-screen bg-gray-50 flex relative overflow-hidden">
                {/* Animated background blobs */}
                <div className="absolute inset-0 pointer-events-none z-0">
                    <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-teal-300/20 rounded-full blur-3xl animate-blob" />
                    <div className="absolute top-40 -right-32 w-[500px] h-[500px] bg-emerald-300/20 rounded-full blur-3xl animate-blob animation-delay-2000" />
                    <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-purple-300/10 rounded-full blur-3xl animate-blob animation-delay-4000" />
                </div>

                {/* Fixed Sidebar */}
                <div className="relative z-20 h-screen">
                    <DealerSidebar />
                </div>

                {/* Main content */}
                <div className="flex-1 flex flex-col ml-64 relative z-10">
                    <DealerNavbar />
                    <main className="flex-1 p-6 mt-16 overflow-y-auto">
                        <Outlet />
                    </main>
                </div>
            </div>
        </DealerOrdersProvider>
    );
};

export default DealerLayout;
