import React, { useState } from 'react';
import './ChangeDetection.css';

export default function ChangeDetection() {
  return (
    <div className="change-detection-container">
      <div className="cd-header">
        <h2>Multi-Temporal Land Cover Change Detection</h2>
        <p className="text-secondary">Analyzing urban expansion and deforestation patterns over a 5-year period.</p>
      </div>

      <div className="comparison-card glass-panel" style={{display: 'flex', flexDirection: 'column', gap: 20}}>
        <div style={{ position: 'relative', borderRadius: 12, overflow: 'hidden', width: '100%', height: 400 }}>
          <img src="/images/change_detection.png" alt="Before and After Event" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
          <div className="image-label" style={{position: 'absolute', bottom: 10, left: 10, background: 'rgba(0,0,0,0.6)', padding: '4px 12px', borderRadius: 6}}>PRE EVENT (Forest)</div>
          <div className="image-label" style={{position: 'absolute', bottom: 10, right: 10, background: 'rgba(0,0,0,0.6)', padding: '4px 12px', borderRadius: 6}}>POST EVENT (Urban Growth)</div>
        </div>

        <div className="cd-stats">
          <div className="stat-box glow-on-hover">
            <h4>Urban Area Expansion</h4>
            <span className="text-danger">+315%</span>
          </div>
          <div className="stat-box glow-on-hover">
            <h4>Vegetation Loss</h4>
            <span className="text-danger">-42%</span>
          </div>
          <div className="stat-box glow-on-hover">
            <h4>New Infrastructure Density</h4>
            <span className="text-purple">High</span>
          </div>
        </div>
      </div>
    </div>
  );
}
