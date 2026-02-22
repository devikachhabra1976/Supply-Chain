import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Signup from './pages/signup';
import Login from './pages/login';

// Admin pages
import AdminLayout from './pages/admin/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import ManageUsers from './pages/admin/ManageUsers';
import ManageProducts from './pages/admin/ManageProducts';
import Orders from './pages/admin/Orders';
import Inventory from './pages/admin/Inventory';
import Reports from './pages/admin/Reports';

// Dealer pages
import DealerLayout from './pages/dealer/DealerLayout';
import DealerDashboard from './pages/dealer/DealerDashboard';
import DealerProducts from './pages/dealer/DealerProducts';
import DealerOrders from './pages/dealer/DealerOrders';
import DealerInvoices from './pages/dealer/DealerInvoices';
import DealerProfile from './pages/dealer/DealerProfile';

// Warehouse pages
import WarehouseLayout from './pages/warehouse/WarehouseLayout';
import WarehouseDashboard from './pages/warehouse/WarehouseDashboard';
import WarehouseInventory from './pages/warehouse/WarehouseInventory';
import WarehouseOrders from './pages/warehouse/WarehouseOrders';
import WarehouseHistory from './pages/warehouse/WarehouseHistory';
import WarehouseProfile from './pages/warehouse/WarehouseProfile';

import ProtectedRoute from './routes/ProtectedRoute';
import './index.css';

const App = () => {
  return (
    <BrowserRouter>
      <BackToLandingListener />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* ── Admin Routes ── */}
        <Route path="/admin" element={<ProtectedRoute role="Admin" />}>
          <Route element={<AdminLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="users" element={<ManageUsers />} />
            <Route path="products" element={<ManageProducts />} />
            <Route path="orders" element={<Orders />} />
            <Route path="inventory" element={<Inventory />} />
            <Route path="reports" element={<Reports />} />
          </Route>
        </Route>

        {/* ── Dealer Routes ── */}
        <Route element={<ProtectedRoute role="dealer" />}>
          <Route element={<DealerLayout />}>
            <Route path="/dealer-dashboard" element={<DealerDashboard />} />
            <Route path="/dealer/products" element={<DealerProducts />} />
            <Route path="/dealer/orders" element={<DealerOrders />} />
            <Route path="/dealer/invoices" element={<DealerInvoices />} />
            <Route path="/dealer/profile" element={<DealerProfile />} />
          </Route>
        </Route>

        {/* ── Warehouse Routes ── */}
        <Route element={<ProtectedRoute role="warehouse-manager" />}>
          <Route element={<WarehouseLayout />}>
            <Route path="/warehouse-dashboard" element={<WarehouseDashboard />} />
            <Route path="/warehouse/inventory" element={<WarehouseInventory />} />
            <Route path="/warehouse/orders" element={<WarehouseOrders />} />
            <Route path="/warehouse/history" element={<WarehouseHistory />} />
            <Route path="/warehouse/profile" element={<WarehouseProfile />} />
          </Route>
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;

// ensures browser back button sends user to landing page instead of previous route
function BackToLandingListener() {
  const navigate = useNavigate();
  useEffect(() => {
    const onPop = () => {
      navigate('/', { replace: true });
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [navigate]);
  return null;
}
