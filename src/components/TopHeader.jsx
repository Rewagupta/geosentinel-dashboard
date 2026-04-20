import React from 'react';
import { Bell, Search, User } from 'lucide-react';
import './TopHeader.css';

export default function TopHeader() {
  return (
    <header className="top-header glass-panel">
      <div className="search-bar">
        <Search size={18} className="search-icon" />
        <input type="text" placeholder="Search coordinates, locations, alerts..." />
      </div>
      <div className="header-actions">
        <button className="action-btn glow-on-hover">
          <Bell size={20} />
          <span className="notification-badge animate-pulse-danger"></span>
        </button>
        <div className="user-profile glow-on-hover">
          <User size={20} />
          <div className="user-info">
            <span className="user-name">Admin</span>
            <span className="user-role">Commander</span>
          </div>
        </div>
      </div>
    </header>
  );
}
