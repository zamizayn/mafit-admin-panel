import React from 'react';

const OccupancyCard = ({ title, percentage, active, total, color }) => {
  return (
    <div style={{
      padding: '1.5rem',
      borderRadius: '16px',
      background: '#fff',
      border: '1px solid #f0f0f0',
      flex: 1,
      minWidth: '280px'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
        <span style={{ fontWeight: 600, color: '#1e293b' }}>{title}</span>
        <span style={{ fontWeight: 700, color: color }}>{percentage}%</span>
      </div>
      
      <div style={{ 
        width: '100%', 
        height: '12px', // Slightly thicker as per design
        background: '#f1f5f9', 
        borderRadius: '6px',
        overflow: 'hidden',
        marginBottom: '1rem'
      }}>
        <div style={{ 
          width: `${percentage}%`, 
          height: '100%', 
          background: color,
          borderRadius: '6px'
        }} />
      </div>
      
      <div style={{ fontSize: '0.875rem', color: '#64748b', fontWeight: 500 }}>
        {active}/{total} active users
      </div>
    </div>
  );
};

export default OccupancyCard;
