import React from 'react';
import {
  LayoutDashboard,
  CalendarRange,
  BookOpen,
  Image,
  Shield,
  Dumbbell,
  Bell,
  CircleDollarSign,
  UserPlus,
  Settings,
  LogOut
} from 'lucide-react';
import { NavLink } from 'react-router-dom';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: CalendarRange, label: 'Slot Management', path: '/slots' },
  { icon: BookOpen, label: 'Bookings', path: '/bookings' },
  { icon: Image, label: 'Media', path: '/media' },
  { icon: Shield, label: 'Facility', path: '/facility' },
  { icon: Dumbbell, label: 'Trainers', path: '/trainers' },
  { icon: Bell, label: 'Notification', path: '/notifications' },
  { icon: CircleDollarSign, label: 'Transaction', path: '/transactions' },
  { icon: UserPlus, label: 'Membership', path: '/membership' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

const Sidebar = () => {
  return (
    <div style={{
      width: '260px',
      height: '100vh',
      background: '#fff',
      borderRight: '1px solid #f0f0f0',
      display: 'flex',
      flexDirection: 'column',
      padding: '1.5rem 0',
      position: 'fixed',
      left: 0,
      top: 0,
      zIndex: 100
    }}>
      <div style={{ padding: '0 1.5rem', marginBottom: '3rem' }}>
        <img src="/logo.png" alt="Mafit Logo" style={{ width: '100%', maxWidth: '180px', objectFit: 'contain' }} />
      </div>

      <nav style={{ flex: 1, padding: '0 0.75rem' }}>
        {menuItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '0.875rem 1.25rem',
              borderRadius: '0 25px 25px 0', //pill style from design
              textDecoration: 'none',
              color: isActive ? '#000' : '#64748b',
              background: isActive ? '#facc15' : 'transparent', // More vibrant yellow
              fontWeight: isActive ? '700' : '500',
              marginBottom: '0.25rem',
              transition: 'all 0.2s',
              marginRight: isActive ? '0' : '0.5rem'
            })}
          >
            <item.icon size={20} />
            <span style={{ fontSize: '0.925rem' }}>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div style={{
        padding: '1.5rem',
        borderTop: '1px solid #f0f0f0',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem'
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          overflow: 'hidden',
          backgroundColor: '#f1f5f9'
        }}>
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Amal" alt="User" />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '0.875rem', fontWeight: 600, color: '#0f172a' }}>AMAL</div>
          <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Facility Manager</div>
        </div>
        <Bell size={18} color="#64748b" style={{ cursor: 'pointer' }} />
      </div>
    </div>
  );
};

export default Sidebar;
