import React, { createContext, useContext, useMemo, useState } from 'react';
import { usersMock } from '../mockData';

const DealersContext = createContext(null);

export const useDealers = () => useContext(DealersContext);

export const DealersProvider = ({ children }) => {
    // initialize dealers only (filter users with role Dealer)
    const [dealers, setDealers] = useState(() => usersMock.filter(u => u.role === 'Dealer'));

    const totalDealers = useMemo(() => dealers.length, [dealers]);
    const activeDealers = useMemo(() => dealers.filter(d => d.status === 'Active').length, [dealers]);
    const pendingApplications = useMemo(() => dealers.filter(d => d.status === 'Pending'), [dealers]);

    const approveDealer = (id) => setDealers(prev => prev.map(d => d.id === id ? { ...d, status: 'Active' } : d));
    const blockDealer = (id) => setDealers(prev => prev.map(d => d.id === id ? { ...d, status: d.status === 'Blocked' ? 'Active' : 'Blocked' } : d));
    const deleteDealer = (id) => setDealers(prev => prev.filter(d => d.id !== id));
    const rejectDealer = (id) => setDealers(prev => prev.map(d => d.id === id ? { ...d, status: 'Rejected' } : d));
    const addDealer = (dealer) => setDealers(prev => [{ ...dealer, status: dealer.status || 'Active' }, ...prev]);

    const value = {
        dealers,
        setDealers,
        totalDealers,
        activeDealers,
        pendingApplications,
        approveDealer,
        blockDealer,
        deleteDealer,
        rejectDealer,
        addDealer
    };

    return (
        <DealersContext.Provider value={value}>
            {children}
        </DealersContext.Provider>
    );
};

export default DealersContext;
