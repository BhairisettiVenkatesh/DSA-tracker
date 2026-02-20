// src/ui/StatCircle.jsx
import React from 'react';

/**
 * StatCircle
 * props:
 *  - label: string (Easy / Medium / Hard)
 *  - count: number
 *  - total: number (total problems to compute percent)
 *  - color: string (CSS color for ring)
 */
export default function StatCircle({ label, count = 0, total = 0, color = '#0ea5a4' }) {
  const percent = total > 0 ? Math.round((count / total) * 100) : 0;
  // limit for CSS
  const p = Math.max(0, Math.min(100, percent));
  const ringStyle = {
    background: `conic-gradient(${color} ${p}%, rgba(0,0,0,0.06) ${p}%)`
  };

  return (
    <div className="stat-circle">
      <div className="stat-ring" style={ringStyle}>
        <div className="stat-inner">
          <div className="stat-count">{count}</div>
          <div className="stat-label">{label}</div>
        </div>
      </div>
      <div className="stat-percent">{p}% of total</div>
    </div>
  );
}
