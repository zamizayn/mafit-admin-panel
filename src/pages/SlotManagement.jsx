import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import SlotCard from '../components/SlotCard';
import { Search, Calendar, ChevronRight, Plus, Rocket } from 'lucide-react';

const slots = [
  { time: '06:00 AM', capacity: '20/20', status: 'SOLDOUT' },
  { time: '07:00 AM', capacity: '18/20', status: 'LIMITED' },
  { time: '08:00 AM', capacity: '05/20', status: 'AVAILABLE' },
  { time: '09:00 AM', capacity: '15/20', status: 'MEDIUM' },
  { time: '10:00 AM', capacity: '08/20', status: 'AVAILABLE' },
  { time: '11:00 AM', capacity: '12/20', status: 'MEDIUM' },
  { time: '12:00 PM', capacity: '00/20', status: 'MAINTENANCE' },
  { time: '01:00 PM', capacity: '04/20', status: 'AVAILABLE' },
  { time: '02:00 PM', capacity: '07/20', status: 'AVAILABLE' },
  { time: '03:00 PM', capacity: '15/20', status: 'MEDIUM' },
  { time: '04:00 PM', capacity: '20/20', status: 'FULL' },
  { time: '05:00 PM', capacity: '20/20', status: 'FULL' },
];

const bookings = [
  { name: 'Alex Johnson', id: 'MF-8821', plan: 'PREMIUM PLUS', status: 'PAID', checkIn: 'Pending Arrival' },
  { name: 'Elena Rodriguez', id: 'MF-4412', plan: 'STANDARD', status: 'OVERDUE', checkIn: '08:58 AM' },
  { name: 'Jordan Doe', id: 'MF-9031', plan: 'PREMIUM PLUS', status: 'PAID', checkIn: 'Pending Arrival' },
];

const SlotManagement = () => {
  const navigate = useNavigate();
  return (
    <div style={{ display: 'flex', background: '#f8fafc', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{ marginLeft: '260px', flex: 1, padding: '2.5rem 4rem' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <div>
            <h1 style={{ color: '#0f172a', fontSize: '2.25rem', fontWeight: 800, marginBottom: '0.5rem' }}>Time Slot Management</h1>
            <p style={{ color: '#64748b', fontSize: '1rem', fontWeight: 500 }}>Configure, monitor, and manage daily gym facility availability.</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button 
              onClick={() => navigate('/slots/scheduling')}
              style={{ background: '#f43f5e', color: '#fff', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, width: 'auto' }}
            >
              <Rocket size={18} /> Scheduling
            </button>
            <button 
              onClick={() => navigate('/slots/add')}
              style={{ background: '#facc15', color: '#000', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, width: 'auto' }}
            >
              <Plus size={18} /> Add Slot
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div style={{ background: '#fff', padding: '1.5rem', borderRadius: '20px', display: 'flex', gap: '1.5rem', alignItems: 'flex-end', marginBottom: '2.5rem', border: '1px solid #f0f0f0' }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Facility</label>
            <select style={{ width: '100%', padding: '0.75rem', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', fontWeight: 600 }}>
              <option>Gym (Main Hall)</option>
            </select>
          </div>
          <div style={{ flex: 2 }}>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Date Selector</label>
            <div style={{ position: 'relative' }}>
              <input type="text" value="10/24/2023" readOnly style={{ width: '100%', padding: '0.75rem', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', fontWeight: 600 }} />
              <Calendar size={18} style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
            </div>
          </div>
          <button style={{ background: '#0f172a', color: '#fff', padding: '0.75rem 2.5rem', borderRadius: '12px', fontWeight: 600, width: 'auto' }}>Search</button>
        </div>

        {/* Live Slot Availability */}
        <section style={{ background: '#fff', padding: '2rem', borderRadius: '24px', border: '1px solid #f0f0f0', marginBottom: '2.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span style={{ color: '#22c55e' }}>●●</span> Live Slot Availability
            </h2>
            <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.75rem', fontWeight: 700, color: '#64748b' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><span style={{ width: '8px', height: '8px', borderRadius: '2px', background: '#e0f2fe' }}></span> Low</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><span style={{ width: '8px', height: '8px', borderRadius: '2px', background: '#fef9c3' }}></span> Med</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><span style={{ width: '8px', height: '8px', borderRadius: '2px', background: '#fae8ff' }}></span> Full</span>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '1.25rem' }}>
            {slots.map((slot, i) => (
              <SlotCard key={i} {...slot} />
            ))}
          </div>
        </section>

        {/* Booking Details */}
        <section style={{ background: '#fff', padding: '2rem', borderRadius: '24px', border: '1px solid #f0f0f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>Booking Details - 09:00 AM Slot</h2>
            <button style={{ background: '#f1f5f9', color: '#64748b', padding: '0.5rem 1rem', borderRadius: '8px', fontSize: '0.875rem', fontWeight: 600, width: 'auto' }}>Today</button>
          </div>

          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', color: '#94a3b8', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                <th style={{ padding: '1rem 0', fontWeight: 600 }}>Member Info</th>
                <th style={{ padding: '1rem 0', fontWeight: 600 }}>Plan</th>
                <th style={{ padding: '1rem 0', fontWeight: 600 }}>Payment Status</th>
                <th style={{ padding: '1rem 0', fontWeight: 600 }}>Check-In</th>
                <th style={{ padding: '1rem 0', fontWeight: 600 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking, i) => (
                <tr key={i} style={{ borderTop: '1px solid #f8fafc' }}>
                  <td style={{ padding: '1.25rem 0' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#f1f5f9', overflow: 'hidden' }}>
                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${booking.name}`} alt="" />
                      </div>
                      <div>
                        <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#1e293b' }}>{booking.name}</div>
                        <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 500 }}>ID: {booking.id}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '1.25rem 0' }}>
                    <span style={{ fontSize: '0.625rem', fontWeight: 800, color: '#8b5cf6', background: 'rgba(139, 92, 246, 0.1)', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>{booking.plan}</span>
                  </td>
                  <td style={{ padding: '1.25rem 0' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: booking.status === 'PAID' ? '#22c55e' : '#f43f5e', fontSize: '0.75rem', fontWeight: 700 }}>
                      <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'currentColor' }}></span> {booking.status}
                    </div>
                  </td>
                  <td style={{ padding: '1.25rem 0' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: booking.checkIn.includes(':') ? '#22c55e' : '#64748b', fontSize: '0.8125rem', fontWeight: 600 }}>
                       {booking.checkIn.includes(':') && '🕒'} {booking.checkIn}
                    </div>
                  </td>
                  <td style={{ padding: '1.25rem 0' }}>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button style={{ background: '#0f172a', color: '#fff', fontSize: '0.75rem', fontWeight: 700, padding: '0.5rem 1rem', borderRadius: '8px', width: 'auto' }}>Check In</button>
                      <button style={{ background: '#f1f5f9', color: '#64748b', fontSize: '0.75rem', fontWeight: 700, padding: '0.5rem 0.75rem', borderRadius: '8px', width: 'auto' }}>⋮</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem', borderTop: '1px solid #f8fafc', paddingTop: '1.5rem' }}>
            <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 500 }}>Showing 3 of 20 total bookings for this slot</span>
            <button style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.875rem', fontWeight: 700, color: '#0f172a', background: 'none', padding: 0, width: 'auto' }}>
              View all <ChevronRight size={18} />
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default SlotManagement;
