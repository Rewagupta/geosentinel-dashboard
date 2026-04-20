import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, ShieldAlert, Cpu } from 'lucide-react';
import './Overview.css';

const mockData = [
  { name: 'Jan', anomalies: 400, scanning: 240 },
  { name: 'Feb', anomalies: 300, scanning: 139 },
  { name: 'Mar', anomalies: 200, scanning: 980 },
  { name: 'Apr', anomalies: 278, scanning: 390 },
  { name: 'May', anomalies: 189, scanning: 480 },
  { name: 'Jun', anomalies: 239, scanning: 380 },
];

export default function Overview() {
  return (
    <div className="overview-container">
      <div className="kpi-grid">
        <div className="kpi-card glass-panel glow-on-hover">
          <div className="kpi-icon" style={{color: 'var(--accent-cyan)'}}>
            <Activity size={24} />
          </div>
          <div className="kpi-info">
            <h3>Total Area Scanned</h3>
            <p className="kpi-value">1,452,000 <span style={{fontSize: '1rem'}}>km²</span></p>
          </div>
        </div>
        <div className="kpi-card glass-panel glow-on-hover">
          <div className="kpi-icon" style={{color: 'var(--accent-red)'}}>
            <ShieldAlert size={24} />
          </div>
          <div className="kpi-info">
            <h3>Active High-Risk Zones</h3>
            <p className="kpi-value text-danger">12</p>
          </div>
        </div>
        <div className="kpi-card glass-panel glow-on-hover">
          <div className="kpi-icon" style={{color: 'var(--accent-purple)'}}>
            <Cpu size={24} />
          </div>
          <div className="kpi-info">
            <h3>Model Confidence</h3>
            <p className="kpi-value text-purple">98.4%</p>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="main-chart">
          <div className="glass-panel" style={{marginBottom: 20}}>
            <h3>Live Intelligence Feed</h3>
            <div className="live-feed-wrapper" style={{ marginTop: 20, position: 'relative', borderRadius: 12, overflow: 'hidden', height: 250 }}>
              <img src="/images/land_cover.png" alt="Live Satellite Feed" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
              <div className="live-badge" style={{position: 'absolute', top: 10, left: 10, background: 'rgba(239, 68, 68, 0.8)', padding: '4px 12px', borderRadius: 20, fontSize: '0.8rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6}}>
                <div className="alert-dot animate-pulse-danger"></div> LIVE
              </div>
            </div>
          </div>
          <div className="glass-panel">
            <h3>Anomaly Detection Timeline</h3>
          <div style={{width: '100%', height: 300, marginTop: 20}}>
            <ResponsiveContainer>
              <AreaChart data={mockData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorAnomalies" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent-red)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="var(--accent-red)" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorScanning" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent-cyan)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="var(--accent-cyan)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="var(--text-secondary)" />
                <YAxis stroke="var(--text-secondary)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-main)', border: '1px solid var(--border-glass)', borderRadius: 8 }}
                  itemStyle={{ color: 'var(--text-primary)' }}
                />
                <Area type="monotone" dataKey="scanning" stroke="var(--accent-cyan)" fillOpacity={1} fill="url(#colorScanning)" />
                <Area type="monotone" dataKey="anomalies" stroke="var(--accent-red)" fillOpacity={1} fill="url(#colorAnomalies)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          </div>
        </div>
        
        <div className="side-panel glass-panel">
          <h3>Recent Alerts</h3>
          <div className="alert-list">
            {[1, 2, 3].map(i => (
              <div key={i} className="alert-item">
                <div className="alert-dot animate-pulse-danger"></div>
                <div className="alert-content">
                  <h4>Significant Flooding Detected</h4>
                  <p>Coordinate {45.12 + i}, -12.4{i}</p>
                  <span className="time">2 hours ago</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
