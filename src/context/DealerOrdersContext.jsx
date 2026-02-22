import React, { createContext, useContext, useState, useEffect } from 'react';

// Extended product catalog for dealers
const dealerProducts = [
    { id: 'p1', name: 'Interior White', category: 'Interior', price: 850, stock: 500, sku: 'INT-WHT-001' },
    { id: 'p2', name: 'Exterior Red', category: 'Exterior', price: 1200, stock: 30, sku: 'EXT-RED-002' },
    { id: 'p3', name: 'Primer Gray', category: 'Primer', price: 650, stock: 80, sku: 'PRM-GRY-003' },
    { id: 'p4', name: 'Enamel Blue', category: 'Enamel', price: 950, stock: 250, sku: 'ENM-BLU-004' },
    { id: 'p5', name: 'Interior Beige', category: 'Interior', price: 780, stock: 120, sku: 'INT-BGE-005' },
    { id: 'p6', name: 'Exterior Green', category: 'Exterior', price: 1100, stock: 200, sku: 'EXT-GRN-006' },
    { id: 'p7', name: 'Primer White', category: 'Primer', price: 600, stock: 350, sku: 'PRM-WHT-007' },
    { id: 'p8', name: 'Interior Yellow', category: 'Interior', price: 820, stock: 90, sku: 'INT-YLW-008' },
    { id: 'p9', name: 'Exterior Black', category: 'Exterior', price: 1050, stock: 0, sku: 'EXT-BLK-009' },
    { id: 'p10', name: 'Enamel Silver', category: 'Enamel', price: 1300, stock: 60, sku: 'ENM-SLV-010' },
];

// Default dealer profile
const defaultProfile = {
    businessName: 'Alpha Paint Traders',
    email: 'dealer@supply.com',
    phone: '+91 98765 43210',
    address: '12, MG Road, Bangalore, Karnataka - 560001',
};

// Seed invoices based on completed orders
const seedInvoices = [
    { id: 'INV-001', orderId: 'ORD-001', product: 'Interior White', amount: 8500, date: '2026-01-10', paymentStatus: 'Paid' },
    { id: 'INV-002', orderId: 'ORD-002', product: 'Exterior Red', amount: 6000, date: '2026-01-18', paymentStatus: 'Paid' },
    { id: 'INV-003', orderId: 'ORD-003', product: 'Primer Gray', amount: 3250, date: '2026-01-25', paymentStatus: 'Unpaid' },
    { id: 'INV-004', orderId: 'ORD-004', product: 'Enamel Blue', amount: 9500, date: '2026-02-03', paymentStatus: 'Paid' },
    { id: 'INV-005', orderId: 'ORD-005', product: 'Interior Beige', amount: 5460, date: '2026-02-14', paymentStatus: 'Unpaid' },
];

const seedOrders = [
    { id: 'ORD-001', productId: 'p1', productName: 'Interior White', qty: 10, totalAmount: 8500, status: 'Delivered', date: '2026-01-10' },
    { id: 'ORD-002', productId: 'p2', productName: 'Exterior Red', qty: 5, totalAmount: 6000, status: 'Dispatched', date: '2026-01-18' },
    { id: 'ORD-003', productId: 'p3', productName: 'Primer Gray', qty: 5, totalAmount: 3250, status: 'Delivered', date: '2026-01-25' },
    { id: 'ORD-004', productId: 'p4', productName: 'Enamel Blue', qty: 10, totalAmount: 9500, status: 'Pending', date: '2026-02-03' },
    { id: 'ORD-005', productId: 'p5', productName: 'Interior Beige', qty: 7, totalAmount: 5460, status: 'Pending', date: '2026-02-14' },
];

const DealerOrdersContext = createContext(null);

export const useDealerOrders = () => useContext(DealerOrdersContext);

export const DealerOrdersProvider = ({ children }) => {
    const [products] = useState(dealerProducts);

    const [orders, setOrders] = useState(() => {
        try {
            const saved = localStorage.getItem('dealerOrders');
            return saved ? JSON.parse(saved) : seedOrders;
        } catch {
            return seedOrders;
        }
    });

    const [invoices, setInvoices] = useState(() => {
        try {
            const saved = localStorage.getItem('dealerInvoices');
            return saved ? JSON.parse(saved) : seedInvoices;
        } catch {
            return seedInvoices;
        }
    });

    const [dealerProfile, setDealerProfile] = useState(() => {
        try {
            const saved = localStorage.getItem('dealerProfile');
            return saved ? JSON.parse(saved) : defaultProfile;
        } catch {
            return defaultProfile;
        }
    });

    useEffect(() => {
        localStorage.setItem('dealerOrders', JSON.stringify(orders));
    }, [orders]);

    useEffect(() => {
        localStorage.setItem('dealerInvoices', JSON.stringify(invoices));
    }, [invoices]);

    useEffect(() => {
        localStorage.setItem('dealerProfile', JSON.stringify(dealerProfile));
    }, [dealerProfile]);

    const placeOrder = (product, qty) => {
        const totalAmount = product.price * qty;
        const newOrder = {
            id: `ORD-${Date.now()}`,
            productId: product.id,
            productName: product.name,
            qty,
            totalAmount,
            status: 'Pending',
            date: new Date().toISOString().split('T')[0],
        };
        setOrders(prev => [newOrder, ...prev]);

        // Also create an invoice (Unpaid)
        const newInvoice = {
            id: `INV-${Date.now()}`,
            orderId: newOrder.id,
            product: product.name,
            amount: totalAmount,
            date: newOrder.date,
            paymentStatus: 'Unpaid',
        };
        setInvoices(prev => [newInvoice, ...prev]);
    };

    const cancelOrder = (orderId) => {
        setOrders(prev => prev.filter(o => o.id !== orderId));
        setInvoices(prev => prev.filter(i => i.orderId !== orderId));
    };

    const updateProfile = (data) => {
        setDealerProfile(prev => ({ ...prev, ...data }));
    };

    const value = {
        products,
        orders,
        invoices,
        dealerProfile,
        placeOrder,
        cancelOrder,
        updateProfile,
    };

    return (
        <DealerOrdersContext.Provider value={value}>
            {children}
        </DealerOrdersContext.Provider>
    );
};

export default DealerOrdersContext;
