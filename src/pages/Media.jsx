import React from 'react';
import Sidebar from '../components/Sidebar';
import { Info, Upload, ChevronDown } from 'lucide-react';

const Media = () => {
  const tabs = ['Home', 'Dashboard', 'Bookings', 'Facility', 'Membership'];
  const activeTab = 'Home';

  return (
    <div style={{ display: 'flex', background: '#f8fafc', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{ marginLeft: '260px', flex: 1, padding: '2.5rem 4rem' }}>
        {/* Header */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h1 style={{ color: '#0f172a', fontSize: '2.25rem', fontWeight: 800, marginBottom: '0.5rem' }}>Media Library</h1>
          <p style={{ color: '#64748b', fontSize: '1rem', fontWeight: 500 }}>Upload and organize media assets used in the application and marketing content.</p>
        </div>

        {/* Notice Box */}
        <div style={{ 
          background: '#fefce8', 
          border: '1px solid #fef08a', 
          borderRadius: '12px', 
          padding: '1rem 1.5rem', 
          display: 'flex', 
          alignItems: 'center', 
          gap: '1rem',
          marginBottom: '2.5rem'
        }}>
          <Info size={20} color="#854d0e" />
          <p style={{ fontSize: '0.875rem', fontWeight: 500, color: '#854d0e', margin: 0 }}>
            Ensure your banner size is <span style={{ fontWeight: 800 }}>380×280px</span>, under <span style={{ fontWeight: 800 }}>2MB</span>, JPG or PNG format.
          </p>
        </div>

        {/* Upload Area */}
        <div style={{ 
          background: '#fff', 
          border: '2px dashed #e2e8f0', 
          borderRadius: '24px', 
          padding: '5rem 2rem', 
          textAlign: 'center',
          marginBottom: '3rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.5rem'
        }}>
          <div style={{ 
            width: '64px', 
            height: '64px', 
            background: '#fef9c3', 
            borderRadius: '50%', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center'
          }}>
            <Upload size={32} color="#facc15" />
          </div>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.5rem' }}>Upload Promotional Media Home Screen Banner</h2>
            <p style={{ fontSize: '0.875rem', color: '#94a3b8', fontWeight: 500 }}>
              Drag and drop images or videos (Recommended: 380x280px for app banners)
            </p>
          </div>
          <button style={{ 
            background: '#facc15', 
            color: '#000', 
            padding: '0.875rem 2.5rem', 
            borderRadius: '12px', 
            fontWeight: 800, 
            fontSize: '1rem',
            border: 'none',
            boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
            width: 'auto'
          }}>
            Select Files
          </button>
        </div>

        {/* Configuration Section */}
        <section>
          <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0f172a', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.5rem' }}>Frame Screen Selection</h3>
          
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '2.5rem' }}>
            {tabs.map(tab => (
              <button 
                key={tab} 
                style={{ 
                  padding: '0.75rem 1.5rem', 
                  borderRadius: '12px', 
                  fontSize: '1rem', 
                  fontWeight: 700,
                  border: 'none',
                  background: activeTab === tab ? '#facc15' : '#f1f5f9',
                  color: activeTab === tab ? '#000' : '#64748b',
                  width: 'auto'
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2.5rem', marginBottom: '3rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.875rem' }}>Display Duration</label>
              <div style={{ position: 'relative' }}>
                <select style={{ width: '100%', padding: '1rem 1.25rem', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#fff', fontWeight: 600, appearance: 'none' }}>
                  <option>5 seconds</option>
                  <option>10 seconds</option>
                  <option>15 seconds</option>
                </select>
                <ChevronDown size={18} style={{ position: 'absolute', right: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
              </div>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.875rem' }}>Banner Link</label>
              <input 
                type="text" 
                placeholder="https://mafitness.com/pool-booking" 
                style={{ width: '100%', padding: '1rem 1.25rem', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#fff', fontWeight: 600 }} 
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <button style={{ 
              background: '#f87171', 
              color: '#fff', 
              padding: '1.25rem 3rem', 
              borderRadius: '12px', 
              fontWeight: 800, 
              fontSize: '1.125rem',
              border: 'none',
              boxShadow: '0 4px 14px rgba(248, 113, 113, 0.4)',
              width: 'auto'
            }}>
              Upload Banner
            </button>
            <button style={{ 
              background: '#f1f5f9', 
              color: '#0f172a', 
              padding: '1.25rem 3rem', 
              borderRadius: '12px', 
              fontWeight: 800, 
              fontSize: '1.125rem',
              border: 'none',
              width: 'auto'
            }}>
              Cancel
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Media;
