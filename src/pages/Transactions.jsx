import React from 'react';
import Sidebar from '../components/Sidebar';
import { Download, Filter, ChevronDown, CheckCircle, Clock, XCircle, MoreHorizontal, ChevronRight } from 'lucide-react';

const stats = [
  { label: 'Total Revenue Today', value: '₹45,200', trend: '+12.5%', trendColor: '#22c55e', icon: '💰' },
  { label: 'Pending Payments', value: '12', trend: '-2%', trendColor: '#f43f5e', icon: '📝' },
  { label: 'Refund Requests', value: '4', trend: 'Stable', trendColor: '#94a3b8', icon: '🔄' }
];

const transactions = [
  { id: '#TXN9821', date: '24 Oct 2026', name: 'Esther Howard', plan: 'ANNUAL GOLD', amount: '₹120', method: 'UPI', status: 'Successful', color: '#22c55e' },
  { id: '#TXN9820', date: '24 Oct 2026', name: 'Wade Warren', plan: 'MONTHLY SILVER', amount: '₹250', method: 'Card', status: 'Successful', color: '#22c55e' },
  { id: '#TXN9819', date: '24 Oct 2026', name: 'Albert Flores', plan: 'QUARTERLY PRO', amount: '₹600', method: 'Cash', status: 'Pending', color: '#f59e0b' },
  { id: '#TXN9818', date: '24 Oct 2026', name: 'Jerome Bell', plan: 'ANNUAL GOLD', amount: '₹120', method: 'UPI', status: 'Failed', color: '#f43f5e' },
  { id: '#TXN9817', date: '24 Oct 2026', name: 'Arlene McCoy', plan: 'MONTHLY SILVER', amount: '₹250', method: 'Card', status: 'Successful', color: '#22c55e' },
  { id: '#TXN9817', date: '24 Oct 2026', name: 'Ronald Richards', plan: 'MONTHLY SILVER', amount: '₹600', method: 'Card', status: 'Successful', color: '#22c55e' },
  { id: '#TXN9817', date: '24 Oct 2026', name: 'Kathryn Murphy', plan: 'MONTHLY SILVER', amount: '₹250', method: 'Card', status: 'Successful', color: '#22c55e' },
  { id: '#TXN9817', date: '24 Oct 2026', name: 'Leslie Alexander', plan: 'MONTHLY SILVER', amount: '₹600', method: 'Card', status: 'Successful', color: '#22c55e' },
  { id: '#TXN9817', date: '24 Oct 2026', name: 'Annette Black', plan: 'MONTHLY SILVER', amount: '₹250', method: 'Card', status: 'Successful', color: '#22c55e' },
  { id: '#TXN9817', date: '24 Oct 2026', name: 'Devon Lane', plan: 'MONTHLY SILVER', amount: '₹600', method: 'Card', status: 'Successful', color: '#22c55e' },
];

const Transaction = () => {
  return (
    <div style={{ display: 'flex', background: '#f8fafc', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{ marginLeft: '260px', flex: 1, padding: '2.5rem 4rem' }}>
        {/* Header */}
        <div style={{ marginBottom: '3rem' }}>
          <h1 style={{ color: '#0f172a', fontSize: '2.25rem', fontWeight: 800, marginBottom: '0.5rem' }}>Transaction</h1>
          <p style={{ color: '#64748b', fontSize: '1rem', fontWeight: 500 }}>Track and manage all payment transactions made by members</p>
        </div>

        {/* Stats Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', marginBottom: '3rem' }}>
          {stats.map((stat, i) => (
            <div key={i} style={{ background: '#fff', borderRadius: '24px', padding: '2rem', border: '1px solid #f1f5f9', position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
                  {stat.icon}
                </div>
                <span style={{ fontSize: '0.625rem', fontWeight: 800, color: stat.trendColor, background: `${stat.trendColor}10`, padding: '0.25rem 0.5rem', borderRadius: '100px' }}>
                  {stat.trend}
                </span>
              </div>
              <div style={{ fontSize: '0.875rem', fontWeight: 600, color: '#64748b', marginBottom: '0.25rem' }}>{stat.label}</div>
              <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0f172a' }}>{stat.value}</div>
            </div>
          ))}
        </div>

        {/* Filter Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Filters:</span>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {['All Status', 'Membership Plan', 'Date Range'].map((f, i) => (
                <button key={i} style={{ padding: '0.625rem 1rem', borderRadius: '10px', background: '#f1f5f9', color: '#0f172a', fontSize: '0.8125rem', fontWeight: 700, border: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', width: 'auto' }}>
                  {f} <ChevronDown size={14} />
                </button>
              ))}
            </div>
          </div>
          <button style={{ background: '#facc15', color: '#000', padding: '0.625rem 1.25rem', borderRadius: '10px', fontSize: '0.8125rem', fontWeight: 800, border: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', width: 'auto' }}>
            <Download size={16} /> Export CSV
          </button>
        </div>

        {/* Transactions Table */}
        <section style={{ background: '#fff', borderRadius: '24px', border: '1px solid #f1f5f9', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', background: '#f8fafc', color: '#94a3b8', fontSize: '0.625rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                <th style={{ padding: '1.25rem 2rem', fontWeight: 700 }}>Transaction ID</th>
                <th style={{ padding: '1.25rem 1rem', fontWeight: 700 }}>Date</th>
                <th style={{ padding: '1.25rem 1rem', fontWeight: 700 }}>Member Name</th>
                <th style={{ padding: '1.25rem 1rem', fontWeight: 700 }}>Plan</th>
                <th style={{ padding: '1.25rem 1rem', fontWeight: 700 }}>Amount</th>
                <th style={{ padding: '1.25rem 1rem', fontWeight: 700 }}>Method</th>
                <th style={{ padding: '1.25rem 2rem', fontWeight: 700 }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((txn, i) => (
                <tr key={i} style={{ borderTop: '1px solid #f8fafc' }}>
                  <td style={{ padding: '1.25rem 2rem', fontSize: '0.8125rem', fontWeight: 700, color: '#1e293b' }}>{txn.id}</td>
                  <td style={{ padding: '1.25rem 1rem', fontSize: '0.8125rem', fontWeight: 600, color: '#64748b' }}>{txn.date}</td>
                  <td style={{ padding: '1.25rem 1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ width: '28px', height: '28px', borderRadius: '6px', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.625rem', fontWeight: 800, color: '#64748b' }}>
                        {txn.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#1e293b' }}>{txn.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: '1.25rem 1rem' }}>
                    <span style={{ fontSize: '0.625rem', fontWeight: 800, color: '#475569', background: '#f1f5f9', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>{txn.plan}</span>
                  </td>
                  <td style={{ padding: '1.25rem 1rem', fontSize: '0.8125rem', fontWeight: 800, color: '#0f172a' }}>{txn.amount}</td>
                  <td style={{ padding: '1.25rem 1rem', fontSize: '0.8125rem', fontWeight: 600, color: '#64748b' }}>{txn.method}</td>
                  <td style={{ padding: '1.25rem 2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: txn.color, fontSize: '0.75rem', fontWeight: 800 }}>
                      {txn.status === 'Successful' && <CheckCircle size={14} />}
                      {txn.status === 'Pending' && <Clock size={14} />}
                      {txn.status === 'Failed' && <XCircle size={14} />}
                      {txn.status}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Table Footer */}
          <div style={{ padding: '1.5rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fff' }}>
            <span style={{ fontSize: '0.8125rem', color: '#94a3b8', fontWeight: 500 }}>Showing 1-10 of 1,240 transactions</span>
            <button style={{ background: 'none', border: 'none', fontSize: '0.875rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '0.5rem', width: 'auto', padding: 0 }}>
              View all <ChevronRight size={18} />
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Transaction;
