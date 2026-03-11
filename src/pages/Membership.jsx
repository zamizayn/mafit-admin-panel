import React from 'react';
import Sidebar from '../components/Sidebar';
import { Plus, Users, CheckCircle, MoreVertical, Filter, Download, ChevronRight } from 'lucide-react';

const tiers = [
  {
    name: 'Basic Starter',
    price: '500',
    type: 'MONTHLY',
    members: '1,240 active members',
    features: [
      { text: 'Gym floor access (Off-peak)', included: true },
      { text: 'Locker room & Showers', included: true },
      { text: 'Group classes not included', included: false }
    ],
    highlight: false
  },
  {
    name: 'Professional',
    price: '800',
    type: 'MOST POPULAR',
    members: '4,892 active members',
    features: [
      { text: '24/7 Unlimited Access', included: true },
      { text: 'All Group Classes included', included: true },
      { text: 'Sauna & Steam room', included: true }
    ],
    highlight: true
  },
  {
    name: 'Elite Performance',
    price: '1500',
    type: 'ANNUAL',
    members: '845 active members',
    features: [
      { text: 'Everything in Pro Tier', included: true },
      { text: '4 Personal Training sessions', included: true },
      { text: 'Monthly Body Analysis', included: true }
    ],
    highlight: false
  }
];

const members = [
  { name: 'Sarah Jenkins', email: 'sarah.j@example.com', plan: 'ANNUAL GOLD', joinDate: 'Oct 12, 2023', status: 'Active', statusColor: '#22c55e', nextPayment: 'Nov 12, 2024' },
  { name: 'Marcus Thorne', email: 'm.thorne@fitness.com', plan: 'QUARTERLY PRO', joinDate: 'Jan 05, 2024', status: 'Expiring', statusColor: '#f59e0b', nextPayment: 'Oct 28, 2024' },
  { name: 'Elena Gilbert', email: 'egilbert@bio.io', plan: 'ANNUAL GOLD', joinDate: 'May 19, 2023', status: 'Inactive', statusColor: '#94a3b8', nextPayment: '-' },
];

const TierCard = ({ tier }) => (
  <div style={{
    background: '#fff',
    borderRadius: '24px',
    padding: '2.5rem',
    border: tier.highlight ? '2px solid #facc15' : '1px solid #f1f5f9',
    position: 'relative',
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    boxShadow: tier.highlight ? '0 20px 25px -5px rgba(250, 204, 21, 0.1)' : 'none'
  }}>
    {tier.highlight && (
      <div style={{
        position: 'absolute',
        top: '2.5rem',
        right: '2.5rem',
        background: '#facc15',
        color: '#000',
        padding: '0.25rem 0.75rem',
        borderRadius: '100px',
        fontSize: '0.625rem',
        fontWeight: 800,
        letterSpacing: '0.05em'
      }}>
        MOST POPULAR
      </div>
    )}
    {!tier.highlight && tier.name === 'Basic Starter' && (
      <div style={{
        position: 'absolute',
        top: '2.5rem',
        right: '2.5rem',
        background: '#f8fafc',
        color: '#94a3b8',
        padding: '0.25rem 0.75rem',
        borderRadius: '100px',
        fontSize: '0.5rem',
        fontWeight: 700,
        letterSpacing: '0.05em'
      }}>
        MONTHLY
      </div>
    )}

    <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.5rem' }}>{tier.name}</h3>
    <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem', marginBottom: '1rem' }}>
      <span style={{ fontSize: '2.5rem', fontWeight: 800, color: tier.highlight ? '#1e293b' : (tier.name === 'Elite Performance' ? '#facc15' : '#0f172a') }}>{tier.price}</span>
      <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#94a3b8' }}>/mo</span>
    </div>

    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2.5rem' }}>
       <Users size={16} color="#facc15" />
       <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#64748b' }}>{tier.members}</span>
    </div>

    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', flex: 1, marginBottom: '2.5rem' }}>
      {tier.features.map((f, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <CheckCircle size={18} color={f.included ? '#22c55e' : '#cbd5e1'} style={{ opacity: f.included ? 1 : 0.5 }} />
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: f.included ? '#475569' : '#cbd5e1' }}>{f.text}</span>
        </div>
      ))}
    </div>

    <button style={{
      width: '100%',
      padding: '0.875rem',
      borderRadius: '12px',
      border: tier.highlight ? 'none' : '1px solid #f1f5f9',
      background: tier.highlight ? '#facc15' : '#fff',
      color: '#000',
      fontSize: '0.8125rem',
      fontWeight: 800,
      cursor: 'pointer'
    }}>
      Manage Plan
    </button>
  </div>
);

const Membership = () => {
  return (
    <div style={{ display: 'flex', background: '#f8fafc', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{ marginLeft: '260px', flex: 1, padding: '2.5rem 4rem' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '3rem' }}>
          <div>
            <h1 style={{ color: '#0f172a', fontSize: '2.25rem', fontWeight: 800, lineHeight: 1.1 }}>Subscription Tiers</h1>
            <p style={{ color: '#64748b', fontSize: '1rem', fontWeight: 500 }}>Scale your business by managing membership offerings.</p>
          </div>
          <button style={{
            background: '#f43f5e',
            color: '#fff',
            padding: '0.75rem 1.75rem',
            borderRadius: '12px',
            fontWeight: 700,
            fontSize: '1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            border: 'none',
            boxShadow: '0 4px 12px rgba(244, 63, 94, 0.3)',
            width: 'auto'
          }}>
            <Plus size={20} /> New Plan
          </button>
        </div>

        {/* Tiers Grid */}
        <div style={{ display: 'flex', gap: '2rem', marginBottom: '4rem' }}>
          {tiers.map((tier, i) => (
            <TierCard key={i} tier={tier} />
          ))}
        </div>

        {/* Member Directory */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
           <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>Member Directory</h2>
           <button style={{ background: 'none', border: 'none', fontSize: '1rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '0.5rem', width: 'auto', padding: 0 }}>
             View all <ChevronRight size={20} />
           </button>
        </div>

        <section style={{ background: '#fff', borderRadius: '24px', padding: '2.5rem', border: '1px solid #f1f5f9' }}>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginBottom: '2rem' }}>
            <button style={{ background: '#f8fafc', padding: '0.5rem 1.25rem', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.5rem', width: 'auto' }}>
              <Filter size={14} /> Filter
            </button>
            <button style={{ background: '#f8fafc', padding: '0.5rem 1.25rem', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.5rem', width: 'auto' }}>
              <Download size={14} /> Export CSV
            </button>
          </div>

          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', color: '#cbd5e1', fontSize: '0.625rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                <th style={{ paddingBottom: '1.5rem', fontWeight: 600 }}>Member</th>
                <th style={{ paddingBottom: '1.5rem', fontWeight: 600 }}>Plan Type</th>
                <th style={{ paddingBottom: '1.5rem', fontWeight: 600 }}>Join Date</th>
                <th style={{ paddingBottom: '1.5rem', fontWeight: 600 }}>Status</th>
                <th style={{ paddingBottom: '1.5rem', fontWeight: 600 }}>Next Payment</th>
                <th style={{ paddingBottom: '1.5rem', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {members.map((member, i) => (
                <tr key={i} style={{ borderTop: '1px solid #f8fafc' }}>
                  <td style={{ padding: '1.5rem 0' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#f1f5f9', overflow: 'hidden' }}>
                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${member.name}`} alt="" />
                      </div>
                      <div>
                        <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#1e293b' }}>{member.name}</div>
                        <div style={{ fontSize: '0.625rem', color: '#94a3b8', fontWeight: 500 }}>{member.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '1.5rem 0' }}>
                    <span style={{ fontSize: '0.625rem', fontWeight: 800, color: '#64748b', background: '#f1f5f9', padding: '0.25rem 0.625rem', borderRadius: '4px' }}>{member.plan}</span>
                  </td>
                  <td style={{ padding: '1.5rem 0', fontSize: '0.8125rem', fontWeight: 600, color: '#64748b' }}>{member.joinDate}</td>
                  <td style={{ padding: '1.5rem 0' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: member.statusColor, fontSize: '0.75rem', fontWeight: 800 }}>
                      <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'currentColor' }}></span> {member.status}
                    </div>
                  </td>
                  <td style={{ padding: '1.5rem 0', fontSize: '0.8125rem', fontWeight: 600, color: '#64748b' }}>{member.nextPayment}</td>
                  <td style={{ padding: '1.5rem 0', textAlign: 'right' }}>
                    <MoreVertical size={18} color="#cbd5e1" style={{ cursor: 'pointer' }} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2.5rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase' }}>Showing 1 to 10 of 6,379 members</span>
            <button style={{ background: 'none', border: 'none', fontSize: '0.875rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '0.5rem', width: 'auto', padding: 0 }}>
              View all <ChevronRight size={18} />
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Membership;
