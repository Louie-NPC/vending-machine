import { useEffect, useState } from 'react';
import { MockAPI } from './services/mockData';
import type { InventoryItem } from './services/mockData';

export function Inventory() {
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
  const [showForm, setShowForm] = useState(false);
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    stock: 0,
    price: 0,
    category: ''
  });

  useEffect(() => {
    loadInventory();
  }, []);

  const loadInventory = async () => {
    try {
      const data = MockAPI.getInventory();
      setInventory(data);
    } catch (error) {
      console.error('Failed to load inventory:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item: InventoryItem) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      stock: item.stock,
      price: item.price,
      category: item.category
    });
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await MockAPI.deleteProduct(id);
        loadInventory(); // Refresh the list
      } catch (error) {
        console.error('Failed to delete item:', error);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (editingItem) {
        // Update existing item
        const updatedItem: InventoryItem = {
          ...editingItem,
          name: formData.name,
          stock: formData.stock,
          price: formData.price,
          category: formData.category
        };
        await MockAPI.updateProduct(updatedItem);
      } else {
        // Add new item
        await MockAPI.addProduct({
          name: formData.name,
          stock: formData.stock,
          price: formData.price,
          category: formData.category,
          status: formData.stock > 5 ? 'In Stock' : (formData.stock > 0 ? 'Low Stock' : 'Out of Stock')
        });
      }
      
      // Reset form and refresh list
      setShowForm(false);
      setEditingItem(null);
      setFormData({ name: '', stock: 0, price: 0, category: '' });
      loadInventory();
    } catch (error) {
      console.error('Failed to save item:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Stock': return 'var(--success)';
      case 'Low Stock': return 'var(--warning)';
      case 'Out of Stock': return 'var(--danger)';
      default: return 'var(--text-muted)';
    }
  };

  if (loading) {
    return <div className="p-6">Loading inventory...</div>;
  }

  return (
    <div className="pop-in">
      <div className="flex justify-between items-center mb-6">
        <h2 style={{ fontSize: '1.8rem', color: '#db2777' }}>Inventory Management</h2>
        <button 
          className="btn btn-primary" 
          onClick={() => {
            setEditingItem(null);
            setFormData({ name: '', stock: 0, price: 0, category: '' });
            setShowForm(true);
          }}
        >
          Add New Item
        </button>
      </div>

      {showForm ? (
        <div className="card mb-6">
          <h3 className="mb-4">{editingItem ? 'Edit Item' : 'Add New Item'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block mb-2">Product Name</label>
                <input
                  type="text"
                  className="input"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                />
              </div>
              <div>
                <label className="block mb-2">Category</label>
                <input
                  type="text"
                  className="input"
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  required
                />
              </div>
              <div>
                <label className="block mb-2">Stock Quantity</label>
                <input
                  type="number"
                  className="input"
                  value={formData.stock}
                  onChange={(e) => setFormData({...formData, stock: parseInt(e.target.value) || 0})}
                  min="0"
                  required
                />
              </div>
              <div>
                <label className="block mb-2">Price ($)</label>
                <input
                  type="number"
                  className="input"
                  value={formData.price}
                  onChange={(e) => setFormData({...formData, price: parseFloat(e.target.value) || 0})}
                  min="0"
                  step="0.01"
                  required
                />
              </div>
            </div>
            <div className="flex gap-2">
              <button type="submit" className="btn btn-primary">
                {editingItem ? 'Update Item' : 'Add Item'}
              </button>
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={() => {
                  setShowForm(false);
                  setEditingItem(null);
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      ) : null}

      <div className="card">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr style={{ borderBottom: '2px solid var(--border)' }}>
                <th className="text-left py-3 px-4">Product</th>
                <th className="text-left py-3 px-4">Category</th>
                <th className="text-left py-3 px-4">Stock</th>
                <th className="text-left py-3 px-4">Price</th>
                <th className="text-left py-3 px-4">Status</th>
                <th className="text-right py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map((item) => (
                <tr key={item.id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td className="py-3 px-4 font-medium">{item.name}</td>
                  <td className="py-3 px-4">{item.category}</td>
                  <td className="py-3 px-4">{item.stock}</td>
                  <td className="py-3 px-4">${item.price.toFixed(2)}</td>
                  <td className="py-3 px-4">
                    <span 
                      style={{ 
                        color: getStatusColor(item.status),
                        background: `${getStatusColor(item.status)}20`,
                        padding: '0.25rem 0.75rem',
                        borderRadius: '9999px',
                        fontSize: '0.85rem'
                      }}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button 
                      className="btn btn-secondary mr-2"
                      onClick={() => handleEdit(item)}
                    >
                      Edit
                    </button>
                    <button 
                      className="btn btn-danger"
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {inventory.length === 0 && (
          <div className="text-center py-8 text-muted">
            No inventory items found. Add your first item!
          </div>
        )}
      </div>
    </div>
  );
}

// Also export as default for flexibility
export default Inventory;