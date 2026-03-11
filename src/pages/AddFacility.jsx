import React from 'react';
import Sidebar from '../components/Sidebar';
import { Upload, Clock, Plus, Trash2, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const equipment = [
  { name: 'Treadmill X-2000', category: 'Cardio', quantity: '12' },
  { name: 'Power Squat Rack', category: 'Strength', quantity: '6' },
  { name: 'Dumbbell Set (5-100lbs)', category: 'Free Weights', quantity: '4' },
];

const AddFacility = () => {
  const navigate = useNavigate();

  return (
    <div style={{ display: 'flex', background: '#f8fafc', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{ marginLeft: '260px', flex: 1, padding: '2.5rem 4rem' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <div>
            <h1 style={{ color: '#0f172a', fontSize: '2.25rem', fontWeight: 800, marginBottom: '0.5rem' }}>Add New Facility</h1>
            <p style={{ color: '#64748b', fontSize: '1rem', fontWeight: 500 }}>Create a new facility and configure its availability and capacity settings</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button 
              onClick={() => navigate('/facility')}
              style={{ background: '#fff', color: '#64748b', padding: '0.75rem 1.5rem', borderRadius: '12px', fontWeight: 700, border: '1px solid #e2e8f0', width: 'auto' }}
            >
              Discard
            </button>
            <button style={{ background: '#facc15', color: '#000', padding: '0.75rem 1.5rem', borderRadius: '12px', fontWeight: 800, border: 'none', width: 'auto' }}>
              Save Changes
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* General Information */}
          <section style={{ background: '#fff', borderRadius: '24px', padding: '2.5rem', border: '1px solid #f1f5f9' }}>
            <h2 style={{ fontSize: '1.125rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.5rem' }}>General Information</h2>
            <p style={{ fontSize: '0.875rem', color: '#94a3b8', fontWeight: 500, marginBottom: '2rem' }}>Basic details and visual representation of the facility area.</p>

            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '3rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Facility Name</label>
                  <input type="text" defaultValue="Main Gym Floor" style={{ width: '100%', padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', fontWeight: 600, color: '#1e293b' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Description</label>
                  <textarea rows="4" style={{ width: '100%', padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', fontWeight: 600, color: '#1e293b', resize: 'none' }}>The primary cardiovascular and strength training zone, featuring state-of-the-art equipment and open floor space for movement training.</textarea>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Floor Image</label>
                <div style={{ 
                  width: '100%', 
                  height: '240px', 
                  borderRadius: '16px', 
                  overflow: 'hidden', 
                  position: 'relative',
                  border: '1px solid #e2e8f0'
                }}>
                  <img src="/trainer_upload_preview.png" alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }} />
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.1)' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.5rem', cursor: 'pointer' }}>
                      <Upload size={24} color="#64748b" />
                    </div>
                    <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#fff' }}>Change Image</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            {/* Capacity & Access */}
            <section style={{ background: '#fff', borderRadius: '24px', padding: '2.5rem', border: '1px solid #f1f5f9' }}>
               <h2 style={{ fontSize: '1.125rem', fontWeight: 800, color: '#0f172a', marginBottom: '2rem' }}>Capacity & Access</h2>
               
               <div style={{ marginBottom: '2rem' }}>
                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1rem' }}>
                   <div>
                     <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#0f172a' }}>Current Capacity</div>
                     <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 500 }}>Live monitoring enabled</div>
                   </div>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ fontSize: '2rem', fontWeight: 800 }}>42</span>
                    <span style={{ color: '#e2e8f0', fontSize: '1.25rem' }}>/</span>
                    <input type="text" defaultValue="50" style={{ width: '60px', padding: '0.5rem', borderRadius: '8px', border: '1px solid #e2e8f0', background: '#f8fafc', fontWeight: 700, textAlign: 'center' }} />
                   </div>
                 </div>
                 <div style={{ height: '8px', background: '#f1f5f9', borderRadius: '4px', position: 'relative' }}>
                   <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: '84%', background: '#facc15', borderRadius: '4px' }} />
                 </div>
               </div>
               
               <p style={{ fontSize: '0.875rem', color: '#64748b', fontWeight: 500 }}>Current number of members booked for this time slot.</p>
            </section>

            {/* Operating Hours */}
            <section style={{ background: '#fff', borderRadius: '24px', padding: '2.5rem', border: '1px solid #f1f5f9' }}>
              <h2 style={{ fontSize: '1.125rem', fontWeight: 800, color: '#0f172a', marginBottom: '2rem' }}>Operating Hours</h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {[
                  { day: 'Mon - Fri', start: '05:00 AM', end: '11:00 PM' },
                  { day: 'Saturday', start: '07:00 AM', end: '09:00 PM' },
                  { day: 'Sunday', start: '08:00 AM', end: '06:00 PM' }
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#64748b' }}>{item.day}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ position: 'relative' }}>
                        <input type="text" value={item.start} readOnly style={{ width: '130px', padding: '0.625rem 0.75rem', borderRadius: '8px', border: '1px solid #e2e8f0', background: '#f8fafc', fontSize: '0.75rem', fontWeight: 700 }} />
                        <Clock size={14} style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                      </div>
                      <span style={{ color: '#cbd5e1' }}>-</span>
                      <div style={{ position: 'relative' }}>
                        <input type="text" value={item.end} readOnly style={{ width: '130px', padding: '0.625rem 0.75rem', borderRadius: '8px', border: '1px solid #e2e8f0', background: '#f8fafc', fontSize: '0.75rem', fontWeight: 700 }} />
                        <Clock size={14} style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button style={{ marginTop: '1.5rem', color: '#facc15', fontSize: '0.75rem', fontWeight: 700, border: 'none', background: 'none', width: 'auto', padding: 0 }}>+ Add Custom Exception</button>
            </section>
          </div>

          {/* Equipment Management */}
          <section style={{ background: '#fff', borderRadius: '24px', padding: '2.5rem', border: '1px solid #f1f5f9' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
              <div>
                <h2 style={{ fontSize: '1.125rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.25rem' }}>Equipment Management</h2>
                <p style={{ fontSize: '0.875rem', color: '#94a3b8', fontWeight: 500 }}>Track and manage inventory on this floor.</p>
              </div>
              <button style={{ background: '#f1f5f9', color: '#0f172a', padding: '0.625rem 1.25rem', borderRadius: '10px', fontSize: '0.875rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem', border: 'none', width: 'auto' }}>
                <Plus size={18} /> Add Equipment
              </button>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ textAlign: 'left', color: '#94a3b8', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  <th style={{ paddingBottom: '1.5rem', fontWeight: 600 }}>Equipment Name</th>
                  <th style={{ paddingBottom: '1.5rem', fontWeight: 600 }}>Category</th>
                  <th style={{ paddingBottom: '1.5rem', fontWeight: 600 }}>Quantity</th>
                  <th style={{ paddingBottom: '1.5rem', fontWeight: 600 }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {equipment.map((item, i) => (
                  <tr key={i} style={{ borderTop: '1px solid #f8fafc' }}>
                    <td style={{ padding: '1.25rem 0' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <span style={{ fontSize: '1rem' }}>🏋️</span>
                        </div>
                        <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#1e293b' }}>{item.name}</span>
                      </div>
                    </td>
                    <td style={{ padding: '1.25rem 0', fontSize: '0.875rem', fontWeight: 600, color: '#64748b' }}>{item.category}</td>
                    <td style={{ padding: '1.25rem 0', fontSize: '0.875rem', fontWeight: 800, color: '#0f172a' }}>{item.quantity}</td>
                    <td style={{ padding: '1.25rem 0' }}>
                      <button style={{ background: '#f1f5f9', color: '#94a3b8', padding: '0.5rem', borderRadius: '8px', border: 'none', width: 'auto' }}>
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>
      </main>
    </div>
  );
};

export default AddFacility;
