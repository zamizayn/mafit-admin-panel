import React from 'react';

const StatCard = ({ title, value, trend, icon: Icon, color, secondaryColor }) => {
  const isPositive = trend.startsWith('+');

  return (
    <div style={{
      padding: '1.25rem',
      borderRadius: '20px',
      background: color,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      minHeight: '140px',
      flex: 1
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#1e293b', opacity: 0.9 }}>{title}</span>
        <div style={{ 
          width: '28px', 
          height: '28px', 
          borderRadius: '8px', 
          background: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: secondaryColor,
          boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
        }}>
          {Icon && <Icon size={16} />}
        </div>
      </div>
      
      <div>
        <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#0f172a', lineHeight: 1 }}>{value}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.5rem' }}>
          <span style={{ 
            fontSize: '0.8125rem', 
            fontWeight: 800, 
            color: isPositive ? '#10b981' : '#f43f5e' 
          }}>
            {trend}
          </span>
          <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 500 }}>from last month</span>
        </div>
      </div>
    </div>
  );
};

export default StatCard;
