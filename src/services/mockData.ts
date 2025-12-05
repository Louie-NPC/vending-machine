export interface Transaction {
  id: string; product: string; amount: number; date: string; method: 'Card' | 'Cash' | 'App';
}

export interface InventoryItem {
  id: number; name: string; stock: number; price: number; category: string; status: 'In Stock' | 'Low Stock' | 'Out of Stock';
}

export interface SalesData {
  month: string; revenue: number; expenses: number;
}

// Initial Data
let inventoryDB: InventoryItem[] = [
  { id: 1, name: 'Cola Zero', stock: 45, price: 1.50, category: 'Drinks', status: 'In Stock' },
  { id: 2, name: 'Potato Chips', stock: 12, price: 2.00, category: 'Snacks', status: 'In Stock' },
  { id: 3, name: 'Orange Juice', stock: 3, price: 2.50, category: 'Drinks', status: 'Low Stock' },
  { id: 4, name: 'Protein Bar', stock: 0, price: 3.00, category: 'Snacks', status: 'Out of Stock' },
  { id: 5, name: 'Water Bottle', stock: 88, price: 1.00, category: 'Drinks', status: 'In Stock' },
  { id: 6, name: 'Gummy Bears', stock: 5, price: 1.75, category: 'Snacks', status: 'Low Stock' },
];

export const MockAPI = {
  login: async (user: string, pass: string) => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    if (user && pass) return { token: 'wra-token-123', name: 'Manager' };
    throw new Error('Invalid credentials');
  },

  getStats: () => ({
    totalRevenue: 5432.50, netProfit: 3240.20, totalSales: 1245, machineStatus: 'Online',
    alerts: inventoryDB.filter(i => i.status !== 'In Stock').length
  }),

  // Inventory CRUD
  getInventory: () => [...inventoryDB],
  updateProduct: async (product: InventoryItem) => {
    await new Promise(r => setTimeout(r, 500));
    inventoryDB = inventoryDB.map(i => i.id === product.id ? product : i);
    return product;
  },
  deleteProduct: async (id: number) => {
    await new Promise(r => setTimeout(r, 500));
    inventoryDB = inventoryDB.filter(i => i.id !== id);
    return true;
  },
  addProduct: async (product: Omit<InventoryItem, 'id'>) => {
    await new Promise(r => setTimeout(r, 500));
    const newId = Math.max(...inventoryDB.map(i => i.id)) + 1;
    inventoryDB.push({ ...product, id: newId });
    return true;
  },

  getRecentTransactions: (): Transaction[] => [
    { id: 'TXN-001', product: 'Cola Zero', amount: 1.50, date: '10:42 AM', method: 'Card' },
    { id: 'TXN-002', product: 'Water Bottle', amount: 1.00, date: '10:45 AM', method: 'App' },
    { id: 'TXN-003', product: 'Potato Chips', amount: 2.00, date: '11:02 AM', method: 'Cash' },
  ],

  getSalesHistory: (): SalesData[] => [
    { month: 'Jan', revenue: 4200, expenses: 2100 },
    { month: 'Feb', revenue: 3800, expenses: 2400 },
    { month: 'Mar', revenue: 5100, expenses: 2200 },
    { month: 'Apr', revenue: 4800, expenses: 1900 },
    { month: 'May', revenue: 5600, expenses: 2800 },
    { month: 'Jun', revenue: 6200, expenses: 2500 },
  ],

  getSettings: () => ({
    storeName: 'Sweet Vending Station', currency: 'USD', lowStockThreshold: 5, adminEmail: 'admin@sweetvending.com'
  }),
  saveSettings: async (settings: any) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return true;
  }
};