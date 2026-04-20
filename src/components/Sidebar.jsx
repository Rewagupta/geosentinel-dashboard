import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Map as MapIcon, History, AlertTriangle, Settings, BarChart2 } from 'lucide-react';
import './Sidebar.css';

const navItems = [
  { name: 'Overview', icon: <LayoutDashboard size={20} />, path: '/' },
  { name: 'Land Cover Map', icon: <MapIcon size={20} />, path: '/map' },
  { name: 'Change Detection', icon: <History size={20} />, path: '/changes' },
  { name: 'Disaster Intel', icon: <AlertTriangle size={20} />, path: '/disasters' },
  { name: 'Analytics Insights', icon: <BarChart2 size={20} />, path: '/analytics' },
];

export default function Sidebar() {
  return (
    <div className="sidebar glass-panel">
      <div className="sidebar-logo">
        <div className="logo-icon glow-on-hover">
          <MapIcon size={28} color="#00f0ff" />
        </div>
        <h2>GeoSentinel<span style={{color: 'var(--accent-cyan)'}}>AI</span></h2>
      </div>
      
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="nav-link">
          <Settings size={20} />
          <span>Settings</span>
        </button>
      </div>
    </div>
  );
}
