import React from 'react';
import './DisasterIntel.css';

export default function DisasterIntel() {
  return (
    <div className="disaster-container">
      <div className="disaster-header">
        <h2>Emergency & Disaster Intelligence</h2>
        <p className="text-secondary">Rapid impact assessment using high-resolution semantic segmentation.</p>
      </div>

      <div className="disaster-grid">
        <div className="disaster-main glass-panel">
          <div className="disaster-status-bar">
            <span className="status-badge alert-critical animate-pulse-danger">CRITICAL ALERT</span>
            <span className="status-location">Region: Sub-urban Sector 9</span>
            <span className="status-type">Disaster Type: Severe Flooding</span>
          </div>

          <div className="disaster-image-wrapper">
            <img src="/images/disaster_impact.png" alt="Flooded Area" className="disaster-image" />
            <div className="scan-line"></div>
          </div>
        </div>

        <div className="disaster-sidebar">
          <div className="impact-stats glass-panel">
            <h3>Impact Assessment</h3>
            <ul className="stats-list">
              <li>
                <span className="stat-label">Inundated Area</span>
                <span className="stat-value text-danger">~12.5 km²</span>
              </li>
              <li>
                <span className="stat-label">Affected Structures</span>
                <span className="stat-value text-orange">Est. 450+</span>
              </li>
              <li>
                <span className="stat-label">Blocked Major Roads</span>
                <span className="stat-value text-orange">6 Intersections</span>
              </li>
              <li>
                <span className="stat-label">Confidence</span>
                <span className="stat-value text-cyan">94.2%</span>
              </li>
            </ul>
          </div>

          <div className="action-panel glass-panel">
            <h3>Recommended Actions</h3>
            <button className="btn-action btn-primary glow-on-hover">Dispatch Rescue Teams</button>
            <button className="btn-action btn-secondary glow-on-hover">Generate Full Report</button>
            <button className="btn-action btn-outline glow-on-hover">Notify Local Authorities</button>
          </div>
        </div>
      </div>
    </div>
  );
}
