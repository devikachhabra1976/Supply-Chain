import React, { createContext, useContext, useState, useEffect } from 'react';

// ── Mock Data ──────────────────────────────────────────────────────────────
const initialProducts = [
    { id: 'p1', name: 'Interior White', category: 'Interior', sku: 'INT-WHT-001', stock: 500, reorderLevel: 50, price: 850 },
    { id: 'p2', name: 'Exterior Red', category: 'Exterior', sku: 'EXT-RED-002', stock: 30, reorderLevel: 100, price: 1200 },
    { id: 'p3', name: 'Primer Gray', category: 'Primer', sku: 'PRM-GRY-003', stock: 80, reorderLevel: 60, price: 650 },
    { id: 'p4', name: 'Enamel Blue', category: 'Enamel', sku: 'ENM-BLU-004', stock: 250, reorderLevel: 30, price: 950 },
    { id: 'p5', name: 'Interior Beige', category: 'Interior', sku: 'INT-BGE-005', stock: 120, reorderLevel: 40, price: 780 },
    { id: 'p6', name: 'Exterior Green', category: 'Exterior', sku: 'EXT-GRN-006', stock: 200, reorderLevel: 70, price: 1100 },
    { id: 'p7', name: 'Primer White', category: 'Primer', sku: 'PRM-WHT-007', stock: 350, reorderLevel: 50, price: 600 },
    { id: 'p8', name: 'Interior Yellow', category: 'Interior', sku: 'INT-YLW-008', stock: 25, reorderLevel: 60, price: 820 },
    { id: 'p9', name: 'Exterior Black', category: 'Exterior', sku: 'EXT-BLK-009', stock: 0, reorderLevel: 50, price: 1050 },
    { id: 'p10', name: 'Enamel Silver', category: 'Enamel', sku: 'ENM-SLV-010', stock: 60, reorderLevel: 40, price: 1300 },
];

const today = new Date().toISOString().split('T')[0];

const initialOrders = [
    { id: 'DO-001', dealer: 'Alpha Traders', product: 'Interior White', productId: 'p1', qty: 20, date: '2026-02-10', status: 'Pending' },
    { id: 'DO-002', dealer: 'Beta Supplies', product: 'Exterior Red', productId: 'p2', qty: 5, date: '2026-02-12', status: 'Dispatched' },
    { id: 'DO-003', dealer: 'Gamma Distributors', product: 'Primer Gray', productId: 'p3', qty: 10, date: '2026-02-14', status: 'Delivered' },
    { id: 'DO-004', dealer: 'Delta Corp', product: 'Enamel Blue', productId: 'p4', qty: 15, date: '2026-02-18', status: 'Pending' },
    { id: 'DO-005', dealer: 'Alpha Traders', product: 'Interior Beige', productId: 'p5', qty: 8, date: '2026-02-20', status: 'Pending' },
    { id: 'DO-006', dealer: 'Beta Supplies', product: 'Exterior Green', productId: 'p6', qty: 12, date: today, status: 'Dispatched' },
    { id: 'DO-007', dealer: 'Gamma Distributors', product: 'Primer White', productId: 'p7', qty: 30, date: today, status: 'Delivered' },
];

const seedHistory = [
    { id: 'H001', type: 'Added', product: 'Interior White', qty: 200, date: '2026-01-15 09:00', by: 'Ravi Kumar' },
    { id: 'H002', type: 'Reduced', product: 'Exterior Red', qty: 5, date: '2026-01-18 11:30', by: 'System (Dispatch)' },
    { id: 'H003', type: 'Added', product: 'Primer Gray', qty: 100, date: '2026-01-20 14:15', by: 'Ravi Kumar' },
    { id: 'H004', type: 'Reduced', product: 'Enamel Blue', qty: 10, date: '2026-02-02 10:00', by: 'System (Dispatch)' },
    { id: 'H005', type: 'Added', product: 'Interior Beige', qty: 50, date: '2026-02-05 08:45', by: 'Ravi Kumar' },
];

const defaultProfile = {
    name: 'Ravi Kumar',
    email: 'warehouse@supply.com',
    phone: '+91 87654 32100',
    location: 'North Warehouse, Industrial Area, Delhi - 110020',
    warehouseId: 'WH-NORTH-01',
};

// ── Context ────────────────────────────────────────────────────────────────
const WarehouseContext = createContext(null);
export const useWarehouse = () => useContext(WarehouseContext);

const load = (key, fallback) => {
    try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : fallback; }
    catch { return fallback; }
};

export const WarehouseProvider = ({ children }) => {
    const [products, setProducts] = useState(() => load('wh_products', initialProducts));
    const [orders, setOrders] = useState(() => load('wh_orders', initialOrders));
    const [history, setHistory] = useState(() => load('wh_history', seedHistory));
    const [profile, setProfile] = useState(() => load('wh_profile', defaultProfile));

    useEffect(() => localStorage.setItem('wh_products', JSON.stringify(products)), [products]);
    useEffect(() => localStorage.setItem('wh_orders', JSON.stringify(orders)), [orders]);
    useEffect(() => localStorage.setItem('wh_history', JSON.stringify(history)), [history]);
    useEffect(() => localStorage.setItem('wh_profile', JSON.stringify(profile)), [profile]);
    // If a user logged in, prefer their name for the warehouse profile (only override default)
    useEffect(() => {
        try {
            const logged = JSON.parse(localStorage.getItem('loggedInUser')) || null;
            if (logged) {
                const nameFromLogin = logged.fullName || logged.name || null;
                if (nameFromLogin && profile?.name === defaultProfile.name) {
                    setProfile(prev => ({ ...prev, name: nameFromLogin }));
                }
            }
        } catch (e) {
            // ignore
        }
    }, []);

    // ── Stock helpers ┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄
    const addLog = (type, product, qty, by = 'Ravi Kumar') => {
        const now = new Date();
        const dateStr = `${now.toISOString().split('T')[0]} ${now.toTimeString().slice(0, 5)}`;
        setHistory(prev => [
            { id: `H${Date.now()}`, type, product, qty, date: dateStr, by },
            ...prev,
        ]);
    };

    const updateStock = (productId, newQty, by) => {
        setProducts(prev => prev.map(p => {
            if (p.id !== productId) return p;
            const diff = newQty - p.stock;
            addLog(diff >= 0 ? 'Added' : 'Reduced', p.name, Math.abs(diff), by);
            return { ...p, stock: newQty };
        }));
    };

    const addNewStock = (productId, addQty, by) => {
        setProducts(prev => prev.map(p => {
            if (p.id !== productId) return p;
            addLog('Added', p.name, addQty, by);
            return { ...p, stock: p.stock + addQty };
        }));
    };

    // ── Order helpers ┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄
    const approveOrder = (orderId) => setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: 'Approved' } : o));

    const dispatchOrder = (orderId) => {
        setOrders(prev => prev.map(o => {
            if (o.id !== orderId) return o;
            // Deduct stock
            setProducts(pp => pp.map(p => {
                if (p.id !== o.productId) return p;
                const newStock = Math.max(0, p.stock - o.qty);
                addLog('Reduced', p.name, o.qty, 'System (Dispatch)');
                return { ...p, stock: newStock };
            }));
            return { ...o, status: 'Dispatched' };
        }));
    };

    const deliverOrder = (orderId) => setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: 'Delivered' } : o));

    const updateProfile = (data) => setProfile(prev => ({ ...prev, ...data }));

    return (
        <WarehouseContext.Provider value={{
            products, orders, history, profile,
            updateStock, addNewStock,
            approveOrder, dispatchOrder, deliverOrder,
            updateProfile,
        }}>
            {children}
        </WarehouseContext.Provider>
    );
};

export default WarehouseContext;
