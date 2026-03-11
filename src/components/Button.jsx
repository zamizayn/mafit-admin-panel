import React from 'react';

const Button = ({ children, onClick, type = 'button', variant = 'primary', style = {}, ...props }) => {
  const isPrimary = variant === 'primary';
  
  return (
    <button
      type={type}
      onClick={onClick}
      style={{
        backgroundColor: isPrimary ? 'var(--primary)' : 'transparent',
        border: isPrimary ? 'none' : '1px solid var(--glass-border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.5rem',
        ...style
      }}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
