import React from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { Plus, Edit3, Trash2, Filter, Download, ChevronRight } from 'lucide-react';

const roles = [
  { 
    name: 'Super Admin', 
    description: 'Full system access, including financial records and user management.', 
    members: '2 Members', 
    level: 'Level 10', 
    color: '#22c55e' 
  },
  { 
    name: 'Senior Trainer', 
    description: 'Manage class schedules, member progress tracking, and trainer assignments.', 
    members: '5 Members', 
    level: 'Level 7', 
    color: '#f97316' 
  },
  { 
    name: 'Front Desk', 
    description: 'Check-in management, membership renewals, and basic inquiries.', 
    members: '8 Members', 
    level: 'Level 4', 
    color: '#3b82f6' 
  },
  { 
    name: 'Facility Manager', 
    description: 'Oversee maintenance slots, equipment audits, and facility bookings.', 
    members: '3 Members', 
    level: 'Level 6', 
    color: '#a855f7' 
  },
  { 
    name: 'Marketing Admin', 
    description: 'Campaign management, social media integration, and leads tracking.', 
    members: '2 Members', 
    level: 'Level 5', 
    color: '#06b6d4' 
  },
];

const Settings = () => {
  const navigate = useNavigate();
  return (
    <div style={{ display: 'flex', background: '#f8fafc', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{ marginLeft: '260px', flex: 1, padding: '2.5rem 4rem' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '3rem' }}>
          <div>
            <h1 style={{ color: '#0f172a', fontSize: '2.25rem', fontWeight: 800, marginBottom: '0.5rem' }}>User Roles</h1>
            <p style={{ color: '#64748b', fontSize: '1rem', fontWeight: 500 }}>Manage user roles and control access permissions across the platform.</p>
          </div>
          <button 
            onClick={() => navigate('/settings/add-role')}
            style={{ 
              background: '#facc15', 
              color: '#000', 
              padding: '0.75rem 1.5rem', 
              borderRadius: '12px', 
              fontWeight: 800, 
              fontSize: '0.875rem', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem',
              border: 'none',
              boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
              width: 'auto'
            }}
          >
            <Plus size={20} /> Add Role
          </button>
        </div>

        {/* Roles Table Card */}
        <section style={{ background: '#fff', borderRadius: '24px', border: '1px solid #f1f5f9', overflow: 'hidden' }}>
          {/* Table Header Controls */}
          <div style={{ padding: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f8fafc' }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 800, color: '#0f172a' }}>System Roles</h2>
            <div style={{ display: 'flex', gap: '1.25rem' }}>
              <Filter size={20} color="#94a3b8" style={{ cursor: 'pointer' }} />
              <Download size={20} color="#94a3b8" style={{ cursor: 'pointer' }} />
            </div>
          </div>

          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', color: '#cbd5e1', fontSize: '0.625rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                <th style={{ padding: '1rem 2rem', fontWeight: 600 }}>Role Name</th>
                <th style={{ padding: '1rem 1rem', fontWeight: 600 }}>Description</th>
                <th style={{ padding: '1rem 1rem', fontWeight: 600 }}>Members</th>
                <th style={{ padding: '1rem 1rem', fontWeight: 600 }}>Access Level</th>
                <th style={{ padding: '1rem 2rem', fontWeight: 600, textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {roles.map((role, i) => (
                <tr key={i} style={{ borderTop: '1px solid #f8fafc' }}>
                  <td style={{ padding: '1.5rem 2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: role.color }}></span>
                      <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#1e293b' }}>{role.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: '1.5rem 1rem', fontSize: '0.875rem', fontWeight: 500, color: '#64748b', maxWidth: '400px', lineHeight: 1.5 }}>
                    {role.description}
                  </td>
                  <td style={{ padding: '1.5rem 1rem', fontSize: '0.8125rem', fontWeight: 700, color: '#475569' }}>
                    {role.members}
                  </td>
                  <td style={{ padding: '1.5rem 1rem', fontSize: '0.8125rem', fontWeight: 800, color: role.color }}>
                    {role.level}
                  </td>
                  <td style={{ padding: '1.5rem 2rem', textAlign: 'right' }}>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
                      <button style={{ 
                        background: '#f8fafc', 
                        padding: '0.5rem', 
                        borderRadius: '8px', 
                        border: '1px solid #e2e8f0', 
                        color: '#64748b',
                        width: 'auto'
                      }}>
                        <Edit3 size={16} />
                      </button>
                      <button style={{ 
                        background: '#f8fafc', 
                        padding: '0.5rem', 
                        borderRadius: '8px', 
                        border: '1px solid #e2e8f0', 
                        color: '#64748b',
                        width: 'auto'
                      }}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Table Footer */}
          <div style={{ padding: '1.5rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8fafc' }}>
            <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase' }}>Showing 5 of 6 roles</span>
            <button style={{ background: 'none', border: 'none', fontSize: '0.875rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '0.5rem', width: 'auto', padding: 0 }}>
              View all <ChevronRight size={18} />
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Settings;
