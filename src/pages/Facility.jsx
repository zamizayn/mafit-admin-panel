import React from 'react';
import Sidebar from '../components/Sidebar';
import { Plus, Edit3, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const facilities = [
  {
    id: 'ZONE A-01',
    name: 'Main GYM',
    description: 'High-intensity training zone with cardio, free weights, and resistance machines.',
    image: '/facility_gym_image.png',
    status: 'ACTIVE',
    statusColor: '#22c55e',
    label: 'Live Occupancy',
    value: '85%',
    subtext: '120 Max',
    capacity: 'CAPACITY'
  },
  {
    id: 'ZONE W-02',
    name: 'Swimming',
    description: 'Temperature-controlled 50m pool with recovery sauna and steam room access.',
    image: '/facility_swimming_image.png',
    status: 'MAINTENANCE',
    statusColor: '#f59e0b',
    label: 'Cleaning Progress',
    value: '40%',
    subtext: 'Off-limit',
    capacity: 'STATUS'
  },
  {
    id: 'ZONE S-01',
    name: 'Yoga',
    description: 'Quiet zone dedicated to yoga, pilates, and meditation classes with sound-proofing.',
    image: '/facility_yoga_image.png',
    status: 'ACTIVE',
    statusColor: '#22c55e',
    label: 'Class Booking',
    value: '95%',
    subtext: '25 Max',
    capacity: 'CAPACITY'
  },
  {
    id: 'ZONE C-04',
    name: 'Badminton Arena',
    description: 'Professional grade courts with spectator seating and equipment rental.',
    image: '/facility_badminton_image.png',
    status: 'CLOSED',
    statusColor: '#64748b',
    label: 'Current Booking',
    value: '0%',
    subtext: 'Locked',
    capacity: 'STATUS'
  }
];

const FacilityCard = ({ facility }) => {
  return (
    <div style={{ 
      background: '#fff', 
      borderRadius: '24px', 
      overflow: 'hidden', 
      border: '1px solid #f1f5f9', 
      display: 'flex',
      height: '100%'
    }}>
      {/* Left: Image */}
      <div style={{ width: '40%', position: 'relative' }}>
        <img 
          src={facility.image} 
          alt={facility.name} 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
        />
      </div>

      {/* Right: Info */}
      <div style={{ width: '60%', padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
          <span style={{ fontSize: '0.625rem', fontWeight: 700, color: '#94a3b8', letterSpacing: '0.05em' }}>{facility.id}</span>
          <span style={{ 
            fontSize: '0.625rem', 
            fontWeight: 800, 
            color: facility.statusColor, 
            background: `${facility.statusColor}10`, 
            padding: '0.125rem 0.5rem', 
            borderRadius: '4px',
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem'
          }}>
            <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'currentColor' }}></span> {facility.status}
          </span>
        </div>

        <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.5rem' }}>{facility.name}</h3>
        <p style={{ fontSize: '0.8125rem', color: '#64748b', fontWeight: 500, lineHeight: 1.5, marginBottom: '1.5rem', flex: 1 }}>
          {facility.description}
        </p>

        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#0f172a' }}>{facility.label}</span>
            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#0f172a' }}>{facility.value}</span>
              <div style={{ fontSize: '0.625rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase' }}>{facility.capacity}</div>
            </div>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: facility.statusColor }}>{facility.subtext}</span>
          </div>
          <div style={{ height: '6px', background: '#f1f5f9', borderRadius: '3px', position: 'relative' }}>
            <div style={{ 
              position: 'absolute', 
              left: 0, 
              top: 0, 
              height: '100%', 
              width: facility.value, 
              background: facility.status === 'ACTIVE' && parseInt(facility.value) > 90 ? '#f43f5e' : (facility.status === 'ACTIVE' ? '#facc15' : facility.statusColor),
              borderRadius: '3px'
            }} />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button style={{ 
            flex: 1, 
            background: '#f1f5f9', 
            color: '#0f172a', 
            padding: '0.625rem', 
            borderRadius: '10px', 
            fontSize: '0.75rem', 
            fontWeight: 700, 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            gap: '0.5rem',
            border: 'none',
            width: 'auto'
          }}>
            <Edit3 size={16} /> Edit
          </button>
          <button style={{ 
            background: '#fee2e2', 
            color: '#f43f5e', 
            padding: '0.625rem', 
            borderRadius: '10px', 
            border: 'none',
            width: 'auto'
          }}>
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

const Facility = () => {
  return (
    <div style={{ display: 'flex', background: '#f8fafc', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{ marginLeft: '260px', flex: 1, padding: '2.5rem 4rem' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <div>
            <h1 style={{ color: '#0f172a', fontSize: '2.25rem', fontWeight: 800, marginBottom: '0.5rem' }}>Facility Management</h1>
            <p style={{ color: '#64748b', fontSize: '1rem', fontWeight: 500 }}>Real-time monitoring and administrative control of MaFitness zones.</p>
          </div>
          <button style={{ 
            background: '#f43f5e', 
            color: '#fff', 
            padding: '0.75rem 1.5rem', 
            borderRadius: '12px', 
            fontWeight: 700, 
            fontSize: '0.875rem', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.5rem',
            border: 'none',
            boxShadow: '0 4px 12px rgba(244, 63, 94, 0.3)',
            width: 'auto'
          }}>
            <Plus size={20} /> Add New Facility
          </button>
        </div>

        {/* Facility Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          {facilities.map((facility, i) => (
            <FacilityCard key={i} facility={facility} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default Facility;
