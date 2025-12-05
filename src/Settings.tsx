import { useState, useEffect } from 'react';
import { MockAPI } from './services/mockData';

export function Settings() {
  const [formData, setFormData] = useState<any>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => { setFormData(MockAPI.getSettings()); }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await MockAPI.saveSettings(formData);
    setSaving(false);
    alert('Settings Saved! ✨');
  };

  if (!formData) return <div>Loading...</div>;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{ marginBottom: '1.5rem', color: '#db2777' }}>Configuration 🛠️</h2>
        <form onSubmit={handleSave} className="card flex flex-col gap-2">
            
            <h3 className="text-sm text-muted uppercase mb-2">Identity</h3>
            <div className="flex gap-4 mb-4">
                <div style={{width:'100%'}}><label>Machine Name</label><input value={formData.storeName} onChange={e => setFormData({...formData, storeName: e.target.value})} /></div>
                <div style={{width:'100%'}}><label>Currency</label><select value={formData.currency} onChange={e => setFormData({...formData, currency: e.target.value})}><option>USD</option><option>EUR</option></select></div>
            </div>

            <h3 className="text-sm text-muted uppercase mb-2">Notifications</h3>
            <div className="mb-4"><label>Admin Email</label><input type="email" value={formData.adminEmail} onChange={e => setFormData({...formData, adminEmail: e.target.value})} /></div>

            <div className="mb-4">
                <label>Low Stock Alert Level</label>
                <div className="flex items-center gap-4">
                  <input type="range" min="1" max="20" value={formData.lowStockThreshold} onChange={e => setFormData({...formData, lowStockThreshold: parseInt(e.target.value)})} style={{ flex: 1 }} />
                  <span className="font-bold" style={{ width: '40px', fontSize: '1.2rem', color: 'var(--primary)' }}>{formData.lowStockThreshold}</span>
                </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
                <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save Changes'}</button>
            </div>
        </form>
    </div>
  );
}

// Also export as default for flexibility
export default Settings;