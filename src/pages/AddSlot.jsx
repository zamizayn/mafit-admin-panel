import React from 'react';
import Sidebar from '../components/Sidebar';
import { Calendar, Clock, ChevronDown, Search } from 'lucide-react';

const AddSlot = () => {
  return (
    <div style={{ display: 'flex', background: '#f8fafc', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{ marginLeft: '260px', flex: 1, padding: '2.5rem 4rem' }}>
        {/* Breadcrumbs */}
        <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', fontWeight: 600 }}>
          <span style={{ color: '#f43f5e' }}>Slot Management</span>
          <span style={{ color: '#94a3b8' }}>›</span>
          <span style={{ color: '#64748b' }}>New slot</span>
        </div>

        {/* Header */}
        <div style={{ marginBottom: '3rem' }}>
          <h1 style={{ color: '#0f172a', fontSize: '2.25rem', fontWeight: 800, marginBottom: '0.5rem' }}>Add New Session Slot</h1>
          <p style={{ color: '#64748b', fontSize: '1rem', fontWeight: 500 }}>Configure a new booking window for members and assign a trainer.</p>
        </div>

        {/* Form Container */}
        <div style={{ 
          maxWidth: '800px', 
          margin: '0 auto', 
          background: '#fff', 
          borderRadius: '24px', 
          padding: '3rem', 
          border: '1px solid #f0f0f0',
          boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)'
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            {/* Facility Selection */}
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', marginBottom: '0.75rem', textTransform: 'uppercase' }}>Facility Selection</label>
              <div style={{ position: 'relative' }}>
                <select style={{ width: '100%', padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', fontWeight: 600, appearance: 'none' }}>
                  <option>Gym Floor</option>
                </select>
                <ChevronDown size={18} style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
              </div>
            </div>

            {/* Trainer Assignment */}
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', marginBottom: '0.75rem', textTransform: 'uppercase' }}>Trainer Assignment</label>
              <div style={{ position: 'relative' }}>
                <input type="text" placeholder="Marco 'The Beast' Rossi" style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', fontWeight: 600 }} />
                <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
              </div>
            </div>

            {/* Date */}
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', marginBottom: '0.75rem', textTransform: 'uppercase' }}>Date</label>
              <div style={{ position: 'relative' }}>
                <input type="text" value="10/25/2023" readOnly style={{ width: '100%', padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', fontWeight: 600 }} />
                <Calendar size={18} style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
              </div>
            </div>

            {/* Capacity Limit */}
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', marginBottom: '0.75rem', textTransform: 'uppercase' }}>Capacity Limit</label>
              <input type="number" defaultValue="15" style={{ width: '100%', padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', fontWeight: 600 }} />
            </div>

            {/* Start Time */}
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', marginBottom: '0.75rem', textTransform: 'uppercase' }}>Start Time</label>
              <div style={{ position: 'relative' }}>
                <input type="text" value="09:00 AM" readOnly style={{ width: '100%', padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', fontWeight: 600 }} />
                <Clock size={18} style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
              </div>
            </div>

            {/* End Time */}
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', marginBottom: '0.75rem', textTransform: 'uppercase' }}>End Time</label>
              <div style={{ position: 'relative' }}>
                <input type="text" value="10:30 AM" readOnly style={{ width: '100%', padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', fontWeight: 600 }} />
                <Clock size={18} style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
              </div>
            </div>
          </div>

          {/* Recurring Options */}
          <div style={{ marginTop: '2rem' }}>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', marginBottom: '1rem', textTransform: 'uppercase' }}>Recurring Options</label>
            <div style={{ display: 'flex', gap: '2rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', fontSize: '0.875rem', fontWeight: 600, color: '#64748b' }}>
                <input type="checkbox" style={{ width: '18px', height: '18px', borderRadius: '4px' }} /> Daily Repeat
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', fontSize: '0.875rem', fontWeight: 600, color: '#1e293b' }}>
                <input type="checkbox" defaultChecked style={{ width: '18px', height: '18px', borderRadius: '4px' }} /> Weekly Repeat
              </label>
            </div>
          </div>

          {/* Slot Visibility */}
          <div style={{ 
            marginTop: '2rem', 
            background: '#f8fafc', 
            padding: '1.25rem', 
            borderRadius: '16px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div>
              <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#1e293b' }}>Slot Visibility</div>
              <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 500 }}>Enable or disable this slot for member booking</div>
            </div>
            <div style={{ 
              width: '44px', 
              height: '24px', 
              background: '#facc15', 
              borderRadius: '12px', 
              position: 'relative', 
              cursor: 'pointer' 
            }}>
              <div style={{ 
                width: '18px', 
                height: '18px', 
                background: '#fff', 
                borderRadius: '50%', 
                position: 'absolute', 
                right: '3px', 
                top: '3px' 
              }}></div>
            </div>
          </div>

          {/* Form Actions */}
          <div style={{ display: 'flex', gap: '1rem', marginTop: '3rem' }}>
            <button style={{ 
              flex: 2, 
              background: '#facc15', 
              color: '#000', 
              padding: '1rem', 
              borderRadius: '12px', 
              fontWeight: 800, 
              fontSize: '1rem',
              border: 'none',
              width: 'auto'
            }}>
              Create Slot
            </button>
            <button style={{ 
              flex: 1, 
              background: '#fff', 
              color: '#64748b', 
              padding: '1rem', 
              borderRadius: '12px', 
              fontWeight: 700, 
              fontSize: '1rem',
              border: '1px solid #e2e8f0',
              width: 'auto'
            }}>
              Cancel
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AddSlot;
