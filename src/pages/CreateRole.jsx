import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Building2, 
  Users, 
  CircleDollarSign, 
  Settings as SettingsIcon,
  Info,
  ChevronRight
} from 'lucide-react';

const CreateRole = () => {
  const navigate = useNavigate();
  const [permissions, setPermissions] = useState([
    { module: 'Dashboard', icon: LayoutDashboard, view: true, edit: false, delete: false },
    { module: 'Facilities', icon: Building2, view: true, edit: true, delete: false },
    { module: 'Members', icon: Users, view: true, edit: true, delete: false },
    { module: 'Transaction', icon: CircleDollarSign, view: false, edit: false, delete: false },
    { module: 'Settings', icon: SettingsIcon, view: false, edit: false, delete: false },
  ]);

  const togglePermission = (index, type) => {
    const newPermissions = [...permissions];
    newPermissions[index][type] = !newPermissions[index][type];
    setPermissions(newPermissions);
  };

  const CustomCheckbox = ({ checked, onChange }) => (
    <div 
      onClick={onChange}
      style={{
        width: '18px',
        height: '18px',
        borderRadius: '4px',
        border: checked ? 'none' : '2px solid #e2e8f0',
        background: checked ? '#facc15' : 'transparent',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      {checked && (
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      )}
    </div>
  );

  return (
    <div style={{ display: 'flex', background: '#f8fafc', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{ marginLeft: '260px', flex: 1, padding: '2.5rem 4rem' }}>
        {/* Header */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h1 style={{ color: '#0f172a', fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>Create New Role</h1>
          <p style={{ color: '#64748b', fontSize: '0.875rem', fontWeight: 500 }}>Define a new role and assign permissions for system access</p>
        </div>

        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '3rem', fontSize: '0.875rem', fontWeight: 700 }}>
          <span style={{ color: '#f43f5e', cursor: 'pointer' }} onClick={() => navigate('/settings')}>Roles</span>
          <ChevronRight size={16} color="#94a3b8" />
          <span style={{ color: '#94a3b8' }}>Create New Role</span>
        </div>

        {/* Form Card */}
        <div style={{ background: '#fff', borderRadius: '24px', padding: '3rem', border: '1px solid #f1f5f9', maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '2rem', marginBottom: '3rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.750rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.75rem' }}>Role Name</label>
              <input 
                type="text" 
                placeholder="e.g. Junior Trainer, Marketing Manager" 
                style={{ width: '100%', padding: '1rem', borderRadius: '10px', border: '1px solid #e2e8f0', background: '#f8fafc', fontWeight: 500, fontSize: '0.875rem' }} 
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.750rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.75rem' }}>Description</label>
              <input 
                type="text" 
                placeholder="Brief overview of the role's responsibilities" 
                style={{ width: '100%', padding: '1rem', borderRadius: '10px', border: '1px solid #e2e8f0', background: '#f8fafc', fontWeight: 500, fontSize: '0.875rem' }} 
              />
            </div>
          </div>

          <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#1e293b', marginBottom: '1.5rem' }}>Permissions</h3>
          
          <div style={{ borderRadius: '16px', border: '1px solid #f1f5f9', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f8fafc', color: '#94a3b8', fontSize: '0.625rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  <th style={{ padding: '1.25rem 2rem', textAlign: 'left', fontWeight: 700 }}>Module</th>
                  <th style={{ padding: '1.25rem 1rem', textAlign: 'center', fontWeight: 700 }}>View</th>
                  <th style={{ padding: '1.25rem 1rem', textAlign: 'center', fontWeight: 700 }}>Edit</th>
                  <th style={{ padding: '1.25rem 1rem', textAlign: 'center', fontWeight: 700 }}>Delete</th>
                </tr>
              </thead>
              <tbody>
                {permissions.map((p, i) => (
                  <tr key={i} style={{ borderTop: '1px solid #f8fafc' }}>
                    <td style={{ padding: '1.25rem 2rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <p.icon size={18} color="#64748b" />
                        <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#1e293b' }}>{p.module}</span>
                      </div>
                    </td>
                    <td style={{ padding: '1.25rem 1rem', textAlign: 'center' }}>
                      <div style={{ display: 'flex', justifyContent: 'center' }}>
                        <CustomCheckbox checked={p.view} onChange={() => togglePermission(i, 'view')} />
                      </div>
                    </td>
                    <td style={{ padding: '1.25rem 1rem', textAlign: 'center' }}>
                      <div style={{ display: 'flex', justifyContent: 'center' }}>
                        <CustomCheckbox checked={p.edit} onChange={() => togglePermission(i, 'edit')} />
                      </div>
                    </td>
                    <td style={{ padding: '1.25rem 1rem', textAlign: 'center' }}>
                      <div style={{ display: 'flex', justifyContent: 'center' }}>
                        <CustomCheckbox checked={p.delete} onChange={() => togglePermission(i, 'delete')} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '3rem' }}>
            <button 
              onClick={() => navigate('/settings')}
              style={{ background: '#fff', color: '#64748b', padding: '0.75rem 2rem', borderRadius: '10px', fontWeight: 800, fontSize: '0.875rem', border: '1px solid #e2e8f0', width: 'auto' }}>
              Cancel
            </button>
            <button 
              style={{ background: '#facc15', color: '#000', padding: '0.75rem 2.5rem', borderRadius: '10px', fontWeight: 800, fontSize: '0.875rem', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', width: 'auto' }}>
              Create Role
            </button>
          </div>
        </div>

        {/* Info Alert */}
        <div style={{ 
          background: '#fffbeb', 
          border: '1px solid #fef3c7', 
          borderRadius: '12px', 
          padding: '1.25rem 2rem', 
          display: 'flex', 
          gap: '1rem', 
          alignItems: 'flex-start',
          maxWidth: '650px',
          margin: '2.5rem auto 0',
        }}>
          <Info size={18} color="#f59e0b" style={{ flexShrink: 0, marginTop: '2px' }} />
          <p style={{ fontSize: '0.75rem', color: '#d97706', fontWeight: 500, lineHeight: 1.6, margin: 0 }}>
            Roles define what your team members can see and do within the Mafit fitness admin platform. You can assign these roles to individual staff members later from the Staff Management section.
          </p>
        </div>
      </main>
    </div>
  );
};

export default CreateRole;
