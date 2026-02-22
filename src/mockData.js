// Mock data for admin dashboard calculations
export const usersMock = [
  { id: 1, name: 'Alpha Traders', role: 'Dealer', status: 'Active', region: 'North-East' },
  { id: 2, name: 'Beta Supplies', role: 'Dealer', status: 'Pending', region: 'South' },
  { id: 3, name: 'Gamma Distributors', role: 'Dealer', status: 'Pending', region: 'Central' },
  { id: 4, name: 'Retail Customer A', role: 'Customer', status: 'Active' },
  { id: 5, name: 'Retail Customer B', role: 'Customer', status: 'Active' },
  { id: 6, name: 'Delta Corp', role: 'Dealer', status: 'Active', region: 'North-East' }
];

export const productsMock = [
  { id: 'p1', name: 'Interior White', category: 'Interior', status: 'Active', stock: 500, reorderLevel: 50, overstockLimit: 400 },
  { id: 'p2', name: 'Exterior Red', category: 'Exterior', status: 'Active', stock: 30, reorderLevel: 100, overstockLimit: 500 },
  { id: 'p3', name: 'Primer Gray', category: 'Primer', status: 'Discontinued', stock: 0, reorderLevel: 20, overstockLimit: 200 },
  { id: 'p4', name: 'Enamel Blue', category: 'Enamel', status: 'Active', stock: 250, reorderLevel: 30, overstockLimit: 300 },
  { id: 'p5', name: 'Interior Beige', category: 'Interior', status: 'Active', stock: 120, reorderLevel: 40, overstockLimit: 250 }
];

export const ordersMock = [
  // B2C: Customer -> Dealer
  { id: 'o1', type: 'B2C', status: 'Completed', from: 'Retail Customer A', to: 'Alpha Traders' },
  { id: 'o2', type: 'B2C', status: 'Completed', from: 'Retail Customer B', to: 'Beta Supplies' },
  // B2B: Dealer -> Company
  { id: 'o3', type: 'B2B', status: 'Pending', from: 'Alpha Traders', to: 'Delta Corp' },
  { id: 'o4', type: 'B2B', status: 'Completed', from: 'Gamma Distributors', to: 'Delta Corp' },
  { id: 'o5', type: 'B2B', status: 'Pending', from: 'Beta Supplies', to: 'Delta Corp' }
];

export const warehousesMock = [
  { name: 'North Warehouse', stock: 800, capacity: 1000 },
  { name: 'Central Hub', stock: 920, capacity: 1000 },
  { name: 'South Depot', stock: 180, capacity: 500 }
];

export default { usersMock, productsMock, ordersMock, warehousesMock };
