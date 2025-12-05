import { useState, useEffect } from 'react';
import { MockAPI } from './services/mockData';
import type { SalesData } from './services/mockData';

export function SalesReports() {
  const [data, setData] = useState<SalesData[]>([]);
  useEffect(() => { setData(MockAPI.getSalesHistory()); }, []);
  const maxVal = Math.max(...data.map(d => d.revenue));

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 style={{ color: '#db2777' }}>Financial Growth 📈</h2>
          <p className="text-muted text-sm">Last 6 Months</p>
        </div>
        <button className="btn btn-secondary">📥 Export</button>
      </div>

      <div style={{ height: '320px', display: 'flex', alignItems: 'flex-end', gap: '1.5rem', padding: '1rem', background: 'white', borderRadius: '1.5rem', border: '2px solid #f3f4f6' }}>
        {data.map((d, i) => (
          <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', height: '100%', justifyContent: 'flex-end' }}>
            <div className="flex items-end gap-1 h-full w-full justify-center">
              <div style={{ width: '40%', height: `${(d.revenue / maxVal) * 80}%`, background: '#f472b6', borderRadius: '10px 10px 0 0', boxShadow: '0 4px 10px rgba(244, 114, 182, 0.3)', transition: 'height 0.5s ease' }} title={`Rev: $${d.revenue}`} />
              <div style={{ width: '40%', height: `${(d.expenses / maxVal) * 80}%`, background: '#c4b5fd', borderRadius: '10px 10px 0 0', transition: 'height 0.5s ease' }} title={`Exp: $${d.expenses}`} />
            </div>
            <span className="text-sm font-bold text-muted">{d.month}</span>
          </div>
        ))}
      </div>

      <div className="flex justify-center gap-6 mt-6">
        <div className="flex items-center gap-2"><div style={{width:12, height:12, background:'#f472b6', borderRadius:6}}></div> <span className="text-sm font-bold">Revenue</span></div>
        <div className="flex items-center gap-2"><div style={{width:12, height:12, background:'#c4b5fd', borderRadius:6}}></div> <span className="text-sm font-bold">Expenses</span></div>
      </div>
    </div>
  );
}

// Also export as default for flexibility
export default SalesReports;