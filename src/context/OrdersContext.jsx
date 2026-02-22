import React, { createContext, useContext, useMemo, useState } from 'react';
import { ordersMock } from '../mockData';

const OrdersContext = createContext(null);

export const useOrders = () => useContext(OrdersContext);

export const OrdersProvider = ({ children }) => {
  // Normalize mock orders into a common shape used by the UI
  const [orders, setOrders] = useState(() => ordersMock.map((o, i) => ({
    id: o.id,
    type: o.type,
    dealer: o.type === 'B2C' ? o.to : (o.from || 'Unknown'),
    date: o.date || `2023-10-${15 - (i % 5)}`,
    amount: o.amount || `$${(Math.floor(Math.random() * 2000) + 200)}`,
    status: o.status || 'Pending'
  })));

  const totalOrders = useMemo(() => orders.length, [orders]);
  const pendingOrders = useMemo(() => orders.filter(o => o.status === 'Pending'), [orders]);
  const b2bPending = useMemo(() => orders.filter(o => o.type === 'B2B' && o.status === 'Pending'), [orders]);
  const b2bCount = useMemo(() => orders.filter(o => o.type === 'B2B').length, [orders]);
  const b2cCount = useMemo(() => orders.filter(o => o.type === 'B2C').length, [orders]);

  const approveOrder = (id) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: 'Shipped' } : o));
  };

  const rejectOrder = (id) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: 'Rejected' } : o));
  };

  const markDelivered = (id) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: 'Delivered' } : o));
  };

  const addOrder = (order) => setOrders(prev => [{ ...order }, ...prev]);

  const value = {
    orders,
    setOrders,
    totalOrders,
    pendingOrders,
    b2bPending,
    b2bCount,
    b2cCount,
    approveOrder,
    rejectOrder,
    markDelivered,
    addOrder,
  };

  return (
    <OrdersContext.Provider value={value}>
      {children}
    </OrdersContext.Provider>
  );
};

export default OrdersContext;
