import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { CheckCircle } from 'lucide-react';

const Notification = () => {
  const [message, setMessage] = useState('');
  const [channels, setChannels] = useState({ push: true, sms: false });
  const [audience, setAudience] = useState('All Members');

  const audiences = [
    { label: 'All Members', count: '1,240', color: '#0f172a' },
    { label: 'Premium Members', count: '450', color: '#f1f5f9' },
    { label: 'Monthly Plan', count: '680', color: '#f1f5f9' },
    { label: 'Inactive Members', count: '112', color: '#f1f5f9' },
    { label: 'Expiring Soon', count: '45', color: '#fee2e2', textColor: '#f43f5e' }
  ];

  return (
    <div style={{ display: 'flex', background: '#f8fafc', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{ marginLeft: '260px', flex: 1, padding: '2.5rem 4rem' }}>
        {/* Header */}
        <div style={{ marginBottom: '3rem' }}>
          <h1 style={{ color: '#0f172a', fontSize: '2.25rem', fontWeight: 800, marginBottom: '0.5rem' }}>Notification</h1>
          <p style={{ color: '#64748b', fontSize: '1rem', fontWeight: 500 }}>Send and manage alerts, updates, and reminders for members</p>
        </div>

        <div style={{ background: '#fff', borderRadius: '24px', padding: '3rem', border: '1px solid #f1f5f9', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          {/* Campaign Title */}
          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 800, color: '#0f172a', marginBottom: '1rem' }}>Campaign Title</label>
            <input 
              type="text" 
              placeholder="e.g. Summer Fitness Challenge 2024" 
              style={{ width: '100%', padding: '1.25rem', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', fontWeight: 500, fontSize: '1rem' }} 
            />
          </div>

          {/* Message Content */}
          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 800, color: '#0f172a', marginBottom: '1rem' }}>Message Content</label>
            <textarea 
              rows="8" 
              placeholder="Compose your message here..." 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              style={{ width: '100%', padding: '1.25rem', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc', fontWeight: 500, fontSize: '1rem', resize: 'none' }} 
            />
            <div style={{ marginTop: '0.75rem', fontSize: '0.875rem', fontWeight: 600, color: '#94a3b8' }}>
              Character Count: <span style={{ color: '#0f172a' }}>{message.length} / 160 (1 SMS)</span>
            </div>
          </div>

          {/* Communication Channels */}
          <div>
            <label style={{ display: 'block', fontSize: '0.625rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.25rem' }}>Communication Channels</label>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div 
                onClick={() => setChannels({...channels, push: !channels.push})}
                style={{ flex: 1, padding: '1.25rem', borderRadius: '12px', border: channels.push ? '1px solid #facc15' : '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer' }}
              >
                <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: channels.push ? '#facc15' : '#fff', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {channels.push && <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#fff' }} />}
                </div>
                <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#0f172a' }}>Push</span>
              </div>
              <div 
                onClick={() => setChannels({...channels, sms: !channels.sms})}
                style={{ flex: 1, padding: '1.25rem', borderRadius: '12px', border: channels.sms ? '1px solid #facc15' : '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer' }}
              >
                <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: channels.sms ? '#facc15' : '#fff', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {channels.sms && <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#fff' }} />}
                </div>
                <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#0f172a' }}>SMS</span>
              </div>
            </div>
          </div>

          {/* Select Target Audience */}
          <section style={{ border: '1px solid #f1f5f9', borderRadius: '20px', padding: '2rem' }}>
            <label style={{ display: 'block', fontSize: '0.625rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.25rem' }}>Select Target Audience</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
               {audiences.map((item, i) => (
                 <button 
                  key={i}
                  onClick={() => setAudience(item.label)}
                  style={{ 
                    padding: '0.75rem 1.25rem', 
                    borderRadius: '100px', 
                    fontSize: '0.75rem', 
                    fontWeight: 700,
                    border: 'none',
                    background: audience === item.label ? '#0f172a' : item.color,
                    color: audience === item.label ? '#fff' : (item.textColor || '#64748b'),
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    width: 'auto'
                  }}
                 >
                   {item.label} <span style={{ opacity: 0.6, fontSize: '0.625rem' }}>{item.count}</span>
                 </button>
               ))}
            </div>
          </section>

          {/* Footer Actions */}
          <div style={{ border: '1px solid #f1f5f9', borderRadius: '20px', padding: '1.5rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#22c55e', fontSize: '0.875rem', fontWeight: 600 }}>
              <CheckCircle size={20} /> Estimated reach: 1,240 members
            </div>
            <button style={{ background: '#facc15', color: '#000', padding: '1rem 2.5rem', borderRadius: '12px', fontWeight: 800, fontSize: '1rem', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', width: 'auto' }}>
              Send Notification
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Notification;
