import { useState } from 'react';

interface LoginProps { onLogin: (user: string) => void; }

export function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      onLogin(username || 'Admin');
      setLoading(false);
    }, 800);
  };

  return (
    <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <form onSubmit={handleSubmit} className="card pop-in" style={{ width: '100%', maxWidth: '380px', textAlign: 'center', border: '4px solid white' }}>
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🍧</div>
          <h1 style={{ fontSize: '1.8rem', color: '#db2777' }}>Sweet Vending</h1>
          <p className="text-muted">Admin Dashboard</p>
        </div>
        <div style={{ marginBottom: '1rem', textAlign: 'left' }}>
          <label style={{ marginLeft: '0.5rem', marginBottom: '0.25rem' }}>Username</label>
          <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="admin" />
        </div>
        <div style={{ marginBottom: '2rem', textAlign: 'left' }}>
          <label style={{ marginLeft: '0.5rem', marginBottom: '0.25rem' }}>Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%', fontSize: '1.1rem' }} disabled={loading}>
          {loading ? 'Opening...' : 'Let me in! ✨'}
        </button>
      </form>
    </div>
  );
}