import React from 'react';

const Input = ({ icon: Icon, placeholder, value, onChange, type = 'text', required = false, style = {}, ...props }) => {
  return (
    <div style={{ position: 'relative', width: '100%' }}>
      {Icon && (
        <Icon 
          size={18} 
          style={{ 
            position: 'absolute', 
            left: '1rem', 
            top: '50%', 
            transform: 'translateY(-50%)',
            color: 'var(--text-secondary)'
          }} 
        />
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        style={{ 
          paddingLeft: Icon ? '2.75rem' : '1rem',
          ...style 
        }}
        {...props}
      />
    </div>
  );
};

export default Input;
