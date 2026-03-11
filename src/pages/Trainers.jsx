import React from 'react';
import Sidebar from '../components/Sidebar';
import { Plus, Star, MoreHorizontal, Calendar, Filter, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const trainers = [
  {
    name: 'Marcus Thorne',
    specialization: 'Strength & Conditioning',
    avatar: '/trainer_marcus.png',
    status: 'AVAILABLE',
    statusColor: '#22c55e',
    bookings: '12',
    rating: '4.9'
  },
  {
    name: 'Sarah Jenkins',
    specialization: 'Yoga & Mindfulness',
    avatar: '/trainer_sarah.png',
    status: 'IN SESSION',
    statusColor: '#f59e0b',
    bookings: '18',
    rating: '5.0'
  },
  {
    name: 'Elena Gilbert',
    specialization: 'Badminton',
    avatar: '/trainer_elena.png',
    status: 'AVAILABLE',
    statusColor: '#22c55e',
    bookings: '24',
    rating: '4.8'
  }
];

const sessions = [
  { trainer: 'Marcus Thorne', member: 'David Miller', time: 'Oct 24, 09:00 AM', status: 'CONFIRMED', statusColor: '#22c55e' },
  { trainer: 'Sarah Jenkins', member: 'Emily Watson', time: 'Oct 24, 10:30 AM', status: 'PENDING', statusColor: '#f59e0b' },
  { trainer: 'Elena Gilbert', member: 'Liam Johnson', time: 'Oct 23, 04:00 PM', status: 'COMPLETED', statusColor: '#64748b' },
  { trainer: 'Marcus Thorne', member: 'Jessica Lee', time: 'Oct 23, 11:00 AM', status: 'CANCELLED', statusColor: '#f43f5e' }
];

const TrainerCard = ({ trainer }) => {
  const navigate = useNavigate();
  return (
    <div style={{ background: '#fff', borderRadius: '24px', padding: '2rem', border: '1px solid #f1f5f9', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
        <div style={{ width: '80px', height: '80px', borderRadius: '16px', overflow: 'hidden', border: '2px solid #f8fafc' }}>
          <img src={trainer.avatar} alt={trainer.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <span style={{ fontSize: '0.625rem', fontWeight: 800, color: trainer.statusColor, letterSpacing: '0.05em' }}>{trainer.status}</span>
      </div>

      <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.25rem' }}>{trainer.name}</h3>
      <p style={{ fontSize: '0.875rem', color: '#94a3b8', fontWeight: 500, marginBottom: '2rem' }}>{trainer.specialization}</p>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2.5rem' }}>
        <div>
          <div style={{ fontSize: '0.625rem', fontWeight: 700, color: '#cbd5e1', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Active Bookings</div>
          <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1e293b' }}>{trainer.bookings}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.625rem', fontWeight: 700, color: '#cbd5e1', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Rating</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '1.25rem', fontWeight: 800, color: '#1e293b' }}>
            {trainer.rating} <Star size={16} fill="#facc15" color="#facc15" />
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '0.75rem' }}>
        <button 
          onClick={() => navigate('/trainers/schedule')}
          style={{ flex: 1, background: '#0f172a', color: '#fff', padding: '0.875rem', borderRadius: '12px', fontSize: '0.875rem', fontWeight: 800, border: 'none', width: 'auto' }}
        >
          Edit Schedule
        </button>
        <button style={{ background: '#fee2e2', color: '#f43f5e', padding: '0.875rem', borderRadius: '12px', border: 'none', width: 'auto' }}>
          <Plus size={20} style={{ transform: 'rotate(45deg)' }} />
        </button>
      </div>
    </div>
  );
};

const Trainers = () => {
  return (
    <div style={{ display: 'flex', background: '#f8fafc', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{ marginLeft: '260px', flex: 1, padding: '2.5rem 4rem' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <div>
            <h1 style={{ color: '#0f172a', fontSize: '2.25rem', fontWeight: 800, marginBottom: '0.5rem' }}>Trainers</h1>
            <p style={{ color: '#64748b', fontSize: '1rem', fontWeight: 500 }}>Manage trainer information, schedules, and facility assignments</p>
          </div>
          <button style={{ background: '#f43f5e', color: '#fff', padding: '0.75rem 1.5rem', borderRadius: '12px', fontWeight: 700, fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.5rem', border: 'none', boxShadow: '0 4px 12px rgba(244, 63, 94, 0.3)', width: 'auto' }}>
            <Plus size={20} /> Add New Trainer
          </button>
        </div>

        {/* Trainers Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', marginBottom: '2.5rem' }}>
          {trainers.map((trainer, i) => (
            <TrainerCard key={i} trainer={trainer} />
          ))}
        </div>

        <div style={{ textAlign: 'right', marginBottom: '3rem' }}>
           <button style={{ background: 'none', border: 'none', fontSize: '1rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '0.5rem', marginLeft: 'auto', width: 'auto', padding: 0 }}>
             View all <ChevronRight size={20} />
           </button>
        </div>

        {/* Recent Bookings & Schedule Overview */}
        <section style={{ background: '#fff', borderRadius: '24px', padding: '2.5rem', border: '1px solid #f1f5f9' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
            <h2 style={{ fontSize: '1.125rem', fontWeight: 800, color: '#0f172a' }}>Recent Bookings & Schedule Overview</h2>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#f8fafc', padding: '0.5rem 1rem', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '0.75rem', fontWeight: 700, color: '#64748b' }}>
                <Calendar size={14} /> October 2026
              </div>
              <button style={{ background: '#f8fafc', padding: '0.5rem 1rem', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', width: 'auto' }}>
                <Filter size={14} /> Filter
              </button>
            </div>
          </div>

          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', color: '#94a3b8', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                <th style={{ paddingBottom: '1.5rem', fontWeight: 600 }}>Trainer Name</th>
                <th style={{ paddingBottom: '1.5rem', fontWeight: 600 }}>Member Name</th>
                <th style={{ paddingBottom: '1.5rem', fontWeight: 600 }}>Session Time</th>
                <th style={{ paddingBottom: '1.5rem', fontWeight: 600 }}>Status</th>
                <th style={{ paddingBottom: '1.5rem', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {sessions.map((session, i) => (
                <tr key={i} style={{ borderTop: '1px solid #f8fafc' }}>
                  <td style={{ padding: '1.25rem 0' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#f1f5f9', overflow: 'hidden' }}>
                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${session.trainer}`} alt="" />
                      </div>
                      <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#1e293b' }}>{session.trainer}</span>
                    </div>
                  </td>
                  <td style={{ padding: '1.25rem 0', fontSize: '0.875rem', fontWeight: 600, color: '#64748b' }}>{session.member}</td>
                  <td style={{ padding: '1.25rem 0', fontSize: '0.875rem', fontWeight: 600, color: '#64748b' }}>{session.time}</td>
                  <td style={{ padding: '1.25rem 0' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: session.statusColor, fontSize: '0.75rem', fontWeight: 800 }}>
                      <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'currentColor' }}></span> {session.status}
                    </div>
                  </td>
                  <td style={{ padding: '1.25rem 0', textAlign: 'right' }}>
                    <MoreHorizontal size={18} color="#cbd5e1" style={{ cursor: 'pointer' }} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ textAlign: 'right', marginTop: '1.5rem' }}>
            <button style={{ background: 'none', border: 'none', fontSize: '0.875rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '0.5rem', marginLeft: 'auto', width: 'auto', padding: 0 }}>
              View all <ChevronRight size={18} />
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Trainers;
