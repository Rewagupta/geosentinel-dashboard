import React from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { Building, Wheat, TrendingUp } from 'lucide-react';
import './Analytics.css';

const urbanGrowthData = [
  { year: '2019', area: 120 },
  { year: '2020', area: 135 },
  { year: '2021', area: 160 },
  { year: '2022', area: 195 },
  { year: '2023', area: 240 },
  { year: '2024', area: 310 },
];

const agriYieldData = [
  { month: 'Jan', healthy: 85, stressed: 15 },
  { month: 'Feb', healthy: 82, stressed: 18 },
  { month: 'Mar', healthy: 75, stressed: 25 },
  { month: 'Apr', healthy: 60, stressed: 40 },
  { month: 'May', healthy: 70, stressed: 30 },
  { month: 'Jun', healthy: 90, stressed: 10 },
];

export default function Analytics() {
  return (
    <div className="analytics-container">
      <div className="analytics-header">
        <h2>Decision-Support Analytics</h2>
        <p className="text-secondary">Insights for Governance, Smart City Planning, and Agri-Startups.</p>
      </div>

      <div className="analytics-grid">
        {/* Urban Growth */}
        <div className="analytics-card glass-panel">
          <div className="card-header">
            <Building size={20} color="var(--accent-cyan)" />
            <h3>Urban Growth & Smart City Planning</h3>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={urbanGrowthData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-glass)" />
                <XAxis dataKey="year" stroke="var(--text-secondary)" fontSize={12} />
                <YAxis stroke="var(--text-secondary)" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--bg-main)', border: '1px solid var(--border-glass)', borderRadius: 8 }} />
                <Bar dataKey="area" fill="var(--accent-cyan)" radius={[4, 4, 0, 0]} name="Developed Area (km²)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="chart-insight text-secondary">
            Urban footprint has expanded by <span className="text-cyan font-bold">158%</span> over 5 years. Recommended action: Revise municipal zoning in outer sectors to accommodate predicted 2025 growth.
          </p>
        </div>

        {/* Real Estate */}
        <div className="analytics-card glass-panel">
          <div className="card-header">
            <TrendingUp size={20} color="var(--accent-purple)" />
            <h3>Real Estate Market Expansion Tracking</h3>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={urbanGrowthData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-glass)" vertical={false} />
                <XAxis dataKey="year" stroke="var(--text-secondary)" fontSize={12} />
                <YAxis stroke="var(--text-secondary)" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--bg-main)', border: '1px solid var(--border-glass)', borderRadius: 8 }} />
                <Line type="monotone" dataKey="area" stroke="var(--accent-purple)" strokeWidth={3} dot={{ r: 4, fill: 'var(--bg-main)', stroke: 'var(--accent-purple)', strokeWidth: 2 }} name="Land Value Index" />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="chart-insight text-secondary">
            Land value index highly correlates with urban expansion. High-density residential zones show <span className="text-purple font-bold">peak market activity</span>.
          </p>
        </div>

        {/* Agriculture */}
        <div className="analytics-card glass-panel grid-col-span-2">
          <div className="card-header">
            <Wheat size={20} color="var(--accent-green)" />
            <h3>Agricultural Land Health Monitoring</h3>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={agriYieldData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-glass)" vertical={false} />
                <XAxis dataKey="month" stroke="var(--text-secondary)" fontSize={12} />
                <YAxis stroke="var(--text-secondary)" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--bg-main)', border: '1px solid var(--border-glass)', borderRadius: 8 }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Bar dataKey="healthy" stackId="a" fill="var(--accent-green)" name="Healthy Crop (%)" />
                <Bar dataKey="stressed" stackId="a" fill="var(--accent-orange)" name="Stressed Crop (%)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="chart-insight text-secondary" style={{marginTop: 10}}>
            Early indicators of water stress detected in April. Post-intervention health improved significantly by June. Useful for agri-startups predicting seasonal yields.
          </p>
        </div>

      </div>
    </div>
  );
}
