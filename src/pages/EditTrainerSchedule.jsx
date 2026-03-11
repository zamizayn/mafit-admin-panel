import React from 'react';
import Sidebar from '../components/Sidebar';
import { ChevronRight } from 'lucide-react';

const days = [
  { name: 'MON', date: '12' },
  { name: 'TUE', date: '13' },
  { name: 'WED', date: '14' },
  { name: 'THU', date: '15' },
  { name: 'FRI', date: '16' },
  { name: 'SAT', date: '17' },
  { name: 'SUN', date: '18' },
];

const hours = [
  '08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM'
];

const sessions = [
  { day: 0, hour: 0, title: 'Available', sub: 'Sarah M. • Yoga', color: '#fef9c3', textColor: '#854d0e', height: 1 },
  { day: 2, hour: 1, title: 'Available', sub: 'Sarah M. • Yoga', color: '#fef9c3', textColor: '#854d0e', height: 1 },
  { day: 0, hour: 2, title: 'Booked: Gym', sub: 'Marcus J. (5 members)', color: '#fee2e2', textColor: '#b91c1c', height: 2 },
  { day: 1, hour: 3, title: 'AVAILABLE', sub: 'David K. • Strength', color: '#facc15', textColor: '#000', height: 1 },
  { day: 2, hour: 5, title: 'Booked: Power Yoga', sub: 'Elena R. (2 members)', color: '#fee2e2', textColor: '#b91c1c', height: 1 },
  { day: 4, hour: 6, title: 'Available', sub: 'David K. • Pilates', color: '#fefce8', textColor: '#854d0e', height: 1 },
];

const EditTrainerSchedule = () => {
  return (
    <div style={{ display: 'flex', background: '#f8fafc', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{ marginLeft: '260px', flex: 1, padding: '2.5rem 4rem' }}>
        {/* Header */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h1 style={{ color: '#0f172a', fontSize: '2.25rem', fontWeight: 800, marginBottom: '0.5rem' }}>Edit Schedule</h1>
          <p style={{ color: '#64748b', fontSize: '1rem', fontWeight: 500 }}>Update trainer availability and modify session timings</p>
          
          <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', fontWeight: 600 }}>
            <span style={{ color: '#f43f5e' }}>Trainers</span>
            <ChevronRight size={16} color="#94a3b8" />
            <span style={{ color: '#64748b' }}>Edit Schedule</span>
          </div>
        </div>

        {/* Schedule Grid */}
        <div style={{ 
          background: '#fff', 
          borderRadius: '24px', 
          border: '1px solid #f1f5f9', 
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column'
        }}>
          {/* Calendar Header */}
          <div style={{ display: 'grid', gridTemplateColumns: '100px repeat(7, 1fr)', marginBottom: '1rem' }}>
            <div />
            {days.map((day, i) => (
              <div key={i} style={{ textAlign: 'center', padding: '1rem' }}>
                <div style={{ fontSize: '0.625rem', fontWeight: 800, color: '#94a3b8', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>{day.name}</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>{day.date}</div>
              </div>
            ))}
          </div>

          {/* Timetable Body */}
          <div style={{ position: 'relative' }}>
            {hours.map((hour, hIndex) => (
              <div key={hIndex} style={{ display: 'grid', gridTemplateColumns: '100px repeat(7, 1fr)', borderTop: '1px solid #f8fafc', minHeight: '80px' }}>
                <div style={{ padding: '1.5rem 0', fontSize: '0.625rem', fontWeight: 700, color: '#cbd5e1', textAlign: 'right', paddingRight: '1rem' }}>{hour}</div>
                {days.map((_, dIndex) => (
                  <div key={dIndex} style={{ borderLeft: '1px solid #f8fafc', position: 'relative' }}>
                    {/* Render matching session if any */}
                    {sessions.filter(s => s.day === dIndex && s.hour === hIndex).map((session, sIdx) => (
                      <div key={sIdx} style={{ 
                        position: 'absolute', 
                        top: '4px', 
                        left: '4px', 
                        right: '4px', 
                        height: `calc(${session.height * 80}px - 8px)`, 
                        background: session.color, 
                        borderRadius: '12px', 
                        padding: '1rem',
                        zIndex: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
                      }}>
                        <div style={{ fontSize: '0.75rem', fontWeight: 800, color: session.textColor, marginBottom: '1.5rem', textTransform: 'uppercase' }}>{session.title}</div>
                        <div style={{ fontSize: '0.625rem', fontWeight: 600, color: session.textColor, opacity: 0.7 }}>{session.sub}</div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default EditTrainerSchedule;
