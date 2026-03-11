import React from 'react';

const SlotCard = ({ time, capacity, status }) => {
  const isSoldOut = status === 'SOLDOUT';
  const isLimited = status === 'LIMITED';
  const isAvailable = status === 'AVAILABLE';
  const isMedium = status === 'MEDIUM';
  const isFull = status === 'FULL';
  const isMaintenance = status === 'MAINTENANCE';

  const getColors = () => {
    if (isSoldOut || isFull) return { bg: '#fae8ff', text: '#d946ef', border: 'rgba(217, 70, 239, 0.1)' };
    if (isLimited || isMedium) return { bg: '#fef9c3', text: '#fbbf24', border: 'rgba(251, 191, 36, 0.1)' };
    if (isAvailable) return { bg: '#e0f2fe', text: '#38bdf8', border: 'rgba(56, 189, 248, 0.1)' };
    if (isMaintenance) return { bg: '#f1f5f9', text: '#94a3b8', border: 'rgba(148, 163, 184, 0.1)' };
    return { bg: '#fff', text: '#1e293b', border: '#f0f0f0' };
  };

  const { bg, text, border } = getColors();

  return (
    <div style={{
      padding: '1.25rem',
      borderRadius: '16px',
      background: status === 'FULL' || status === 'SOLDOUT' || status === 'LIMITED' || status === 'MEDIUM' || status === 'AVAILABLE' ? bg : '#fff',
      border: `1px solid ${status === 'AVAILABLE' || status === 'LIMITED' || status === 'MEDIUM' || status === 'FULL' || status === 'SOLDOUT' || status === 'MAINTENANCE' ? border : '#f0f0f0'}`,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.25rem',
      flex: 1,
      minWidth: '140px',
      textAlign: 'center'
    }}>
      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: text, textTransform: 'uppercase' }}>{time}</div>
      <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>{capacity}</div>
      <div style={{ fontSize: '0.625rem', fontWeight: 700, color: text, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{status}</div>
    </div>
  );
};

export default SlotCard;
