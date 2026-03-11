import React from 'react';
import Sidebar from '../components/Sidebar';
import StatCard from '../components/StatCard';
import OccupancyCard from '../components/OccupancyCard';
import { Users, Calendar, CircleDollarSign, Dumbbell, CalendarDays, ChevronRight } from 'lucide-react';

const recentBookings = [
  { member: 'Alice Johnson', activity: 'Personal Training', trainer: 'Courtney Henry', time: '9am to 10am', status: 'Confirmed', avatar: '1' },
  { member: 'Cameron Williamson', activity: 'Personal Training', trainer: 'Dianne Russell', time: '10am to 11am', status: 'Confirmed', avatar: '2' },
  { member: 'Cody Fisher', activity: 'Personal Training', trainer: 'Ralph Edwards', time: '10am to 11am', status: 'Confirmed', avatar: '3' },
  { member: 'Courtney Henry', activity: 'Personal Training', trainer: 'Ronald Richards', time: '10am to 11am', status: 'Confirmed', avatar: '4' },
  { member: 'Leslie Alexander', activity: 'Personal Training', trainer: 'Darlene Robertson', time: '10am to 11am', status: 'Confirmed', avatar: '5' },
  { member: 'Bessie Cooper', activity: 'Personal Training', trainer: 'Brooklyn Simmons', time: '10am to 11am', status: 'Confirmed', avatar: '6' },
];

const Dashboard = () => {
  return (
    <div style={{ display: 'flex', background: '#f8fafc', minHeight: '100vh' }}>
      <Sidebar />
      
      <main style={{ marginLeft: '260px', flex: 1, padding: '2.5rem 4rem' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <div>
            <h1 style={{ color: '#0f172a', fontSize: '2.25rem', fontWeight: 800, marginBottom: '0.5rem' }}>Operational Overview</h1>
            <p style={{ color: '#64748b', fontSize: '1rem', fontWeight: 500 }}>Real-time gym performance and facility status</p>
          </div>
          <button style={{ 
            background: '#fff', 
            border: '1px solid #e2e8f0', 
            color: '#0f172a', 
            padding: '0.625rem 1.25rem', 
            borderRadius: '12px',
            fontSize: '0.875rem',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            width: 'auto',
            boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
          }}>
            <CalendarDays size={18} />
            Today, Oct 26
          </button>
        </div>

        {/* Stats Grid - 4 Columns in a row */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(4, 1fr)', 
          gap: '1.5rem', 
          marginBottom: '3rem' 
        }}>
          <StatCard 
            title="Total Members" 
            value="330" 
            trend="+12%" 
            icon={Users} 
            color="#fef9c3" 
            secondaryColor="#fbbf24" 
          />
          <StatCard 
            title="Today's Booking" 
            value="70" 
            trend="+5%" 
            icon={Calendar} 
            color="#e0f2fe" 
            secondaryColor="#38bdf8" 
          />
          <StatCard 
            title="Monthly Revenue" 
            value="12,430" 
            trend="+8%" 
            icon={CircleDollarSign} 
            color="#fae8ff" 
            secondaryColor="#d946ef" 
          />
          <StatCard 
            title="Active Trainers" 
            value="18" 
            trend="+0%" 
            icon={Dumbbell} 
            color="#ffedd5" 
            secondaryColor="#fb923c" 
          />
        </div>

        {/* Occupancy Section */}
        <section style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '0.875rem', fontWeight: 700, color: '#64748b', letterSpacing: '0.05em', marginBottom: '1.25rem', textTransform: 'uppercase' }}>
            Live Facility Occupancy
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            <OccupancyCard title="Gym Floor" percentage={82} active={41} total={50} color="#eab308" />
            <OccupancyCard title="Swimming Pool" percentage={30} active={6} total={20} color="#3b82f6" />
            <OccupancyCard title="Badminton Court" percentage={100} active={4} total={4} color="#22c55e" />
            <OccupancyCard title="Yoga Studio" percentage={15} active={3} total={20} color="#f97316" />
          </div>
        </section>

        {/* Recent Bookings Table */}
        <section style={{ background: '#fff', borderRadius: '20px', padding: '1.5rem', border: '1px solid #f0f0f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.125rem', fontWeight: 700, color: '#0f172a' }}>Recent Bookings</h2>
            <button style={{ color: '#0f172a', fontSize: '0.875rem', fontWeight: 600, padding: 0, width: 'auto', background: 'none', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              View all <ChevronRight size={16} />
            </button>
          </div>

          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', color: '#94a3b8', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                <th style={{ padding: '0.75rem 0', fontWeight: 500 }}>Member</th>
                <th style={{ padding: '0.75rem 0', fontWeight: 500 }}>Activity</th>
                <th style={{ padding: '0.75rem 0', fontWeight: 500 }}>Trainer</th>
                <th style={{ padding: '0.75rem 0', fontWeight: 500 }}>Time</th>
                <th style={{ padding: '0.75rem 0', fontWeight: 500 }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentBookings.map((booking, i) => (
                <tr key={i} style={{ borderTop: '1px solid #f8fafc' }}>
                  <td style={{ padding: '1rem 0' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <img 
                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${booking.member}`} 
                        alt="" 
                        style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#f1f5f9' }} 
                      />
                      <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#1e293b' }}>{booking.member}</span>
                    </div>
                  </td>
                  <td style={{ padding: '1rem 0', fontSize: '0.875rem', color: '#64748b' }}>{booking.activity}</td>
                  <td style={{ padding: '1rem 0' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <img 
                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${booking.trainer}`} 
                        alt="" 
                        style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#f1f5f9' }} 
                      />
                      <span style={{ fontSize: '0.875rem', color: '#64748b' }}>{booking.trainer}</span>
                    </div>
                  </td>
                  <td style={{ padding: '1rem 0', fontSize: '0.875rem', color: '#64748b' }}>{booking.time}</td>
                  <td style={{ padding: '1rem 0' }}>
                    <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#0f172a' }}>{booking.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
