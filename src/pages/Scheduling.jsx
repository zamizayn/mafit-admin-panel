import React from 'react';
import Sidebar from '../components/Sidebar';
import { ChevronLeft, ChevronRight, Settings, Clock } from 'lucide-react';

const timeSlots = [
  { time: '06:00 - 08:00', limit: 40, bookings: 35, total: 40, status: 'ACTIVE', color: '#eab308' },
  { time: '08:00 - 10:00', limit: 50, bookings: 25, total: 50, status: 'ACTIVE', color: '#eab308' },
  { time: '12:00 - 14:00', limit: 0, bookings: 0, total: 0, status: 'DISABLED', color: '#f43f5e' },
  { time: '17:00 - 19:00', limit: 60, bookings: 58, total: 60, status: 'FULL', color: '#f43f5e' },
];

const Scheduling = () => {
  return (
    <div style={{ display: 'flex', background: '#f8fafc', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{ marginLeft: '260px', flex: 1, padding: '2.5rem 4rem' }}>
        {/* Breadcrumbs */}
        <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', fontWeight: 600 }}>
          <span style={{ color: '#f43f5e' }}>Slot Management</span>
          <span style={{ color: '#94a3b8' }}>›</span>
          <span style={{ color: '#64748b' }}>Scheduling</span>
        </div>

        {/* Header */}
        <div style={{ marginBottom: '3rem' }}>
          <h1 style={{ color: '#0f172a', fontSize: '2.25rem', fontWeight: 800, marginBottom: '0.5rem' }}>Scheduling & Maintenance</h1>
          <p style={{ color: '#64748b', fontSize: '1rem', fontWeight: 500 }}>Configure gym capacity, manage operational hours, and schedule maintenance downtime.</p>
        </div>

        <div style={{ display: 'flex', gap: '2rem' }}>
          {/* Left Column - Calendar */}
          <div style={{ 
            flex: '0 0 350px', 
            background: '#fff', 
            borderRadius: '24px', 
            padding: '1.5rem', 
            border: '1px solid #f0f0f0',
            height: 'fit-content'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <span style={{ fontWeight: 800, color: '#0f172a' }}>October 2023</span>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <ChevronLeft size={20} color="#64748b" style={{ cursor: 'pointer' }} />
                <ChevronRight size={20} color="#64748b" style={{ cursor: 'pointer' }} />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.5rem', textAlign: 'center', marginBottom: '1rem' }}>
              {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(day => (
                <span key={day} style={{ fontSize: '0.625rem', fontWeight: 700, color: '#94a3b8' }}>{day}</span>
              ))}
              {Array.from({ length: 31 }, (_, i) => i + 1).map(day => (
                <div 
                  key={day} 
                  style={{ 
                    padding: '0.5rem', 
                    fontSize: '0.875rem', 
                    fontWeight: 600, 
                    color: day === 15 ? '#f43f5e' : (day === 8 ? '#000' : '#64748b'),
                    background: day === 8 ? '#fef9c3' : 'transparent',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    position: 'relative'
                  }}
                >
                  {day}
                  {day === 15 && <div style={{ width: '4px', height: '4px', background: '#f43f5e', borderRadius: '50%', margin: '2px auto 0' }}></div>}
                </div>
              ))}
            </div>

            <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', color: '#64748b' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#facc15' }}></span>
                Current Day Selected
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', color: '#64748b' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#f43f5e' }}></span>
                Scheduled Maintenance (Closed)
              </div>
            </div>
          </div>

          {/* Right Column - Daily Time Slots */}
          <div style={{ flex: 1, background: '#fff', borderRadius: '24px', padding: '2rem', border: '1px solid #f0f0f0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>Daily Time Slots</h2>
                <p style={{ fontSize: '0.875rem', color: '#94a3b8', fontWeight: 500 }}>Set capacity limits for regular gym hours</p>
              </div>
              <div style={{ background: '#f1f5f9', padding: '0.25rem', borderRadius: '8px', display: 'flex' }}>
                <button style={{ padding: '0.5rem 1rem', fontSize: '0.75rem', fontWeight: 700, borderRadius: '6px', background: '#fff', color: '#0f172a' }}>Today</button>
                <button style={{ padding: '0.5rem 1rem', fontSize: '0.75rem', fontWeight: 700, borderRadius: '6px', background: 'transparent', color: '#94a3b8' }}>Weekly</button>
              </div>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ textAlign: 'left', color: '#94a3b8', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  <th style={{ paddingBottom: '1.5rem', fontWeight: 600 }}>Time Slot</th>
                  <th style={{ paddingBottom: '1.5rem', fontWeight: 600 }}>Capacity Limit</th>
                  <th style={{ paddingBottom: '1.5rem', fontWeight: 600 }}>Current Bookings</th>
                  <th style={{ paddingBottom: '1.5rem', fontWeight: 600 }}>Status</th>
                  <th style={{ paddingBottom: '1.5rem', fontWeight: 600 }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {timeSlots.map((slot, i) => (
                  <tr key={i} style={{ borderTop: '1px solid #f8fafc' }}>
                    <td style={{ padding: '1.5rem 0' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, color: '#1e293b', fontSize: '0.875rem' }}>
                        <Clock size={16} color="#64748b" /> {slot.time}
                      </div>
                    </td>
                    <td style={{ padding: '1.5rem 0' }}>
                      <input 
                        type="text" 
                        value={slot.limit} 
                        readOnly
                        style={{ width: '60px', padding: '0.5rem', borderRadius: '8px', border: '1px solid #e2e8f0', background: '#f8fafc', fontWeight: 700, textAlign: 'center' }} 
                      />
                    </td>
                    <td style={{ padding: '1.5rem 0' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ flex: 1, height: '6px', background: '#f1f5f9', borderRadius: '3px', position: 'relative', minWidth: '100px' }}>
                          <div style={{ 
                            position: 'absolute', 
                            left: 0, 
                            top: 0, 
                            height: '100%', 
                            width: slot.total > 0 ? `${(slot.bookings / slot.total) * 100}%` : '0%', 
                            background: slot.color,
                            borderRadius: '3px'
                          }} />
                        </div>
                        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b' }}>{slot.bookings}/{slot.total || 'N/A'}</span>
                      </div>
                    </td>
                    <td style={{ padding: '1.5rem 0' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 800, color: slot.status === 'ACTIVE' ? '#22c55e' : (slot.status === 'FULL' ? '#f59e0b' : '#f43f5e') }}>
                        {slot.status}
                      </span>
                    </td>
                    <td style={{ padding: '1.5rem 0' }}>
                      <Settings size={18} color="#94a3b8" style={{ cursor: 'pointer' }} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
              <button style={{ 
                background: '#0f172a', 
                color: '#fff', 
                padding: '0.875rem 2rem', 
                borderRadius: '12px', 
                fontWeight: 700, 
                fontSize: '0.875rem',
                width: 'auto'
              }}>
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Scheduling;
