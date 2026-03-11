import React from 'react';
import Sidebar from '../components/Sidebar';
import { Search, Calendar, ChevronDown, Filter, LayoutGrid, Download, MoreVertical } from 'lucide-react';

const stats = [
  { label: 'TOTAL TODAY', value: '128', trend: '+12%', color: '#f8fafc', trendColor: '#22c55e' },
  { label: 'AVAILABLE', value: '36', trend: null, color: '#f8fafc', trendColor: '#22c55e' },
  { label: 'OCCUPIED', value: '92', trend: null, color: '#f8fafc', trendColor: '#f43f5e' },
  { label: 'REVENUE', value: '₹12,450', trend: null, color: '#f8fafc' },
];

const bookings = [
  { member: 'John Doe', id: 'MF-4521', facility: 'Gym Floor', slot: '08:00 AM', trainer: 'Mike Ross', payment: 'PAID', status: 'CONFIRMED' },
  { member: 'Sarah Smith', id: 'MF-2210', facility: 'Yoga Studio', slot: '09:30 AM', trainer: 'Anna Lee', payment: 'PENDING', status: 'PENDING' },
  { member: 'Robert Brown', id: 'MF-8832', facility: 'Pool Side', slot: '07:00 AM', trainer: 'Steve Rogers', payment: 'PAID', status: 'CANCELLED' },
  { member: 'Robert Brown', id: 'MF-8832', facility: 'Gym Side', slot: '07:00 AM', trainer: 'Eleanor Pena', payment: 'PAID', status: 'CANCELLED' },
  { member: 'Robert Brown', id: 'MF-8832', facility: 'Yoga Side', slot: '07:00 AM', trainer: 'Ronald Richards', payment: 'PAID', status: 'CANCELLED' },
  { member: 'Robert Brown', id: 'MF-8832', facility: 'Pool Side', slot: '07:00 AM', trainer: 'Guy Hawkins', payment: 'PAID', status: 'CANCELLED' },
  { member: 'Robert Brown', id: 'MF-8832', facility: 'Pool Side', slot: '07:00 AM', trainer: 'Jane Cooper', payment: 'PAID', status: 'CANCELLED' },
];

const Bookings = () => {
  return (
    <div style={{ display: 'flex', background: '#f8fafc', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{ marginLeft: '260px', flex: 1, padding: '2.5rem 4rem' }}>
        {/* Header */}
        <div style={{ marginBottom: '3rem' }}>
          <h1 style={{ color: '#0f172a', fontSize: '2.25rem', fontWeight: 800, marginBottom: '0.5rem' }}>Booking</h1>
          <p style={{ color: '#64748b', fontSize: '1rem', fontWeight: 500 }}>Manage user bookings, track schedules, and ensure smooth facility access</p>
        </div>

        {/* Stats Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
          {stats.map((stat, i) => (
            <div key={i} style={{ background: '#fff', padding: '1.5rem', borderRadius: '20px', border: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '0.625rem', fontWeight: 800, color: '#94a3b8', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>{stat.label}</div>
                <div style={{ fontSize: '1.75rem', fontWeight: 800, color: stat.label === 'AVAILABLE' ? '#22c55e' : (stat.label === 'OCCUPIED' ? '#f43f5e' : '#0f172a') }}>{stat.value}</div>
              </div>
              {stat.trend && (
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: stat.trendColor, background: `${stat.trendColor}10`, padding: '0.25rem 0.5rem', borderRadius: '6px' }}>
                  {stat.trend}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Filter Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div style={{ position: 'relative', width: '240px' }}>
              <select style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 2.5rem', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#fff', fontWeight: 600, appearance: 'none' }}>
                <option>Gym Main Floor</option>
              </select>
              <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', width: '8px', height: '8px', borderRadius: '50%', border: '2px solid #64748b' }}></div>
              <ChevronDown size={18} style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
            </div>
            <div style={{ position: 'relative', width: '200px' }}>
              <input type="text" value="Oct 24, 2026" readOnly style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 2.5rem', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#fff', fontWeight: 600 }} />
              <Calendar size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button style={{ background: '#f8fafc', border: '1px solid #e2e8f0', color: '#64748b', p: '0.75rem', borderRadius: '12px', width: 'auto' }}><Filter size={20} /></button>
            <button style={{ background: '#f8fafc', border: '1px solid #e2e8f0', color: '#64748b', p: '0.75rem', borderRadius: '12px', width: 'auto' }}><LayoutGrid size={20} /></button>
          </div>
        </div>

        {/* Recent Bookings Table */}
        <div style={{ background: '#fff', borderRadius: '24px', padding: '2rem', border: '1px solid #f1f5f9' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>Recent Bookings</h2>
              <span style={{ background: '#f43f5e', color: '#fff', fontSize: '0.625rem', fontWeight: 800, padding: '0.25rem 0.5rem', borderRadius: '4px', textTransform: 'uppercase' }}>2 ACTIONS REQUIRED</span>
            </div>
            <button style={{ background: '#f1f5f9', color: '#0f172a', border: 'none', padding: '0.625rem 1rem', borderRadius: '10px', fontSize: '0.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem', width: 'auto' }}>
              <Download size={16} /> EXPORT CSV
            </button>
          </div>

          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', color: '#94a3b8', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                <th style={{ paddingBottom: '1.5rem', fontWeight: 600 }}>Member</th>
                <th style={{ paddingBottom: '1.5rem', fontWeight: 600 }}>Facility</th>
                <th style={{ paddingBottom: '1.5rem', fontWeight: 600 }}>Time Slot</th>
                <th style={{ paddingBottom: '1.5rem', fontWeight: 600 }}>Trainer</th>
                <th style={{ paddingBottom: '1.5rem', fontWeight: 600 }}>Payment</th>
                <th style={{ paddingBottom: '1.5rem', fontWeight: 600 }}>Status</th>
                <th style={{ paddingBottom: '1.5rem' }}></th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking, i) => (
                <tr key={i} style={{ borderTop: '1px solid #f8fafc' }}>
                  <td style={{ padding: '1.25rem 0' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#f1f5f9', overflow: 'hidden' }}>
                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${booking.member}`} alt="" />
                      </div>
                      <div>
                        <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#1e293b' }}>{booking.member}</div>
                        <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 500 }}>ID: {booking.id}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '1.25rem 0', fontSize: '0.875rem', fontWeight: 600, color: '#64748b' }}>{booking.facility}</td>
                  <td style={{ padding: '1.25rem 0', fontSize: '0.875rem', fontWeight: 600, color: '#64748b' }}>{booking.slot}</td>
                  <td style={{ padding: '1.25rem 0', fontSize: '0.875rem', fontWeight: 600, color: '#64748b' }}>{booking.trainer}</td>
                  <td style={{ padding: '1.25rem 0' }}>
                    <span style={{ fontSize: '0.625rem', fontWeight: 800, color: booking.payment === 'PAID' ? '#10b981' : '#f59e0b' }}>{booking.payment}</span>
                  </td>
                  <td style={{ padding: '1.25rem 0' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 800, color: booking.status === 'CONFIRMED' ? '#6366f1' : (booking.status === 'PENDING' ? '#f59e0b' : '#f43f5e') }}>
                      {booking.status}
                    </span>
                  </td>
                  <td style={{ padding: '1.25rem 0', textAlign: 'right' }}>
                    <MoreVertical size={18} color="#94a3b8" style={{ cursor: 'pointer' }} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default Bookings;
