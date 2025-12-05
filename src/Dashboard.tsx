import { useEffect, useState } from 'react';
import { MockAPI } from './services/mockData';
import Inventory from './Inventory.tsx';
import SalesReports from './Sales.tsx';
import Settings from './Settings.tsx';

// --- Overview Sub-Component ---
const Overview = ({ stats, transactions }: any) => (
  <div className="pop-in">
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
      <StatCard title="Daily Revenue" value={`$${stats.totalRevenue.toLocaleString()}`} icon="💸" color="pink" />
      <StatCard title="Net Profit" value={`$${stats.netProfit.toLocaleString()}`} icon="💎" color="purple" highlight />
      <StatCard title="Stock Alerts" value={stats.alerts} icon="🔔" color="orange" />
      <StatCard title="Status" value="Online" icon="✨" color="green" />
    </div>

    <div className="card">
      <div className="flex justify-between items-center mb-4">
        <h3 style={{ fontSize: '1.3rem' }}>Recent Yummies Sold</h3>
        <button className="btn btn-secondary" style={{fontSize:'0.8rem', padding: '0.5rem 1rem'}}>See All</button>
      </div>
      <div className="flex flex-col gap-3">
        {transactions.map((t: any) => (
          <div key={t.id} className="flex justify-between items-center p-2" style={{ background: 'white', padding: '1rem', borderRadius: '1rem', boxShadow: '0 2px 5px rgba(0,0,0,0.03)' }}>
            <div className="flex items-center gap-4">
              <div style={{ width: 45, height: 45, background: '#fce7f3', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>{t.method === 'Card' ? '💳' : '🪙'}</div>
              <div><div className="font-bold">{t.product}</div><div className="text-muted text-sm">{t.date}</div></div>
            </div>
            <div className="font-bold" style={{ color: '#10b981', background: '#d1fae5', padding: '0.3rem 0.8rem', borderRadius: '1rem' }}>+${t.amount.toFixed(2)}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export function Dashboard({ user, onLogout }: { user: string; onLogout: () => void }) {
  const [currentView, setCurrentView] = useState<'dashboard' | 'inventory' | 'sales' | 'settings'>('dashboard');
  const [stats, setStats] = useState<any>(null);
  const [transactions, setTransactions] = useState<any[]>([]);

  useEffect(() => {
    setStats(MockAPI.getStats());
    setTransactions(MockAPI.getRecentTransactions());
  }, [currentView]);

  if (!stats) return <div className="p-6">Loading Sweetness...</div>;

  return (
    <div className="flex h-full" style={{ minHeight: '100vh', padding: '1rem', gap: '1rem' }}>
      {/* Floating Sidebar */}
      <aside className="card" style={{ width: '260px', display: 'flex', flexDirection: 'column', height: 'calc(100vh - 2rem)', position: 'fixed', left: '1rem', zIndex: 10 }}>
        <div className="p-4" style={{ textAlign: 'center', marginBottom: '1rem' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🍩</div>
            <h3 style={{ fontSize: '1.4rem', color: 'var(--primary-hover)' }}>Vending<span style={{color: 'var(--accent)'}}>UI</span></h3>
        </div>
        <nav className="flex-col gap-3 flex" style={{ flex: 1 }}>
          <NavBtn label="Dashboard" icon="🏡" active={currentView === 'dashboard'} onClick={() => setCurrentView('dashboard')} />
          <NavBtn label="Inventory" icon="🍫" active={currentView === 'inventory'} onClick={() => setCurrentView('inventory')} />
          <NavBtn label="Money Stats" icon="💰" active={currentView === 'sales'} onClick={() => setCurrentView('sales')} />
          <NavBtn label="Settings" icon="⚙️" active={currentView === 'settings'} onClick={() => setCurrentView('settings')} />
        </nav>
        <div className="p-4 bg-pink-50 rounded-2xl mt-4">
            <div className="flex items-center gap-3 mb-3">
                <div style={{width:40, height:40, borderRadius:'50%', background:'white', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.2rem', boxShadow: '0 2px 5px rgba(0,0,0,0.1)'}}>🦄</div>
                <div><div className="text-sm font-bold">{user}</div><div className="text-xs text-muted">Manager</div></div>
            </div>
            <button onClick={onLogout} className="btn btn-danger w-full" style={{ fontSize: '0.85rem' }}>Log Out</button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1" style={{ marginLeft: '280px', paddingRight: '1rem' }}>
        <header className="flex justify-between items-center mb-6 pop-in">
          <h1 style={{ fontSize: '2rem', color: '#db2777' }}>
              {currentView === 'dashboard' ? 'Hello, Boss! 👋' : currentView === 'inventory' ? 'Stock Room 📦' : currentView === 'sales' ? 'Profit Charts 📈' : 'Configuration 🛠️'}
          </h1>
          <button className="btn btn-secondary" style={{ borderRadius: '50%', width: '50px', height: '50px', padding: 0 }}>🔔</button>
        </header>
        {currentView === 'dashboard' && <Overview stats={stats} transactions={transactions} />}
        {currentView === 'inventory' && <div className="pop-in"><Inventory /></div>}
        {currentView === 'sales' && <div className="pop-in"><SalesReports /></div>}
        {currentView === 'settings' && <div className="pop-in"><Settings /></div>}
      </main>
    </div>
  );
}

// Helpers
const NavBtn = ({ label, icon, active, onClick }: any) => (
  <button onClick={onClick} style={{ display: 'flex', alignItems: 'center', gap: '15px', width: '100%', padding: '15px', borderRadius: '1.2rem', background: active ? 'var(--primary)' : 'transparent', color: active ? 'white' : 'var(--text-muted)', fontWeight: 'bold', transition: 'all 0.2s', textAlign: 'left', boxShadow: active ? '0 8px 20px -5px rgba(244, 114, 182, 0.4)' : 'none' }}>
    <span style={{ fontSize: '1.2rem' }}>{icon}</span> {label}
  </button>
);
const StatCard = ({ title, value, icon, color, highlight }: any) => {
  const gradients: any = { pink: 'linear-gradient(135deg, #fce7f3, #fff1f2)', purple: 'linear-gradient(135deg, #ede9fe, #f5f3ff)', orange: 'linear-gradient(135deg, #ffedd5, #fff7ed)', green: 'linear-gradient(135deg, #dcfce7, #f0fdf4) '};
  return (
    <div className="card" style={{ background: highlight ? 'white' : gradients[color], border: highlight ? '2px solid var(--accent)' : 'none', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: -10, right: -10, fontSize: '4rem', opacity: 0.1 }}>{icon}</div>
      <p className="text-muted text-sm mb-1">{title}</p>
      <h2 style={{ fontSize: '1.8rem', color: 'var(--text-main)' }}>{value}</h2>
    </div>
  );
};