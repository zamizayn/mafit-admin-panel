import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { Plus, Edit3, Trash2, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getAllFacilities } from '../services/facilityService';

const FacilityCard = ({ facility }) => {
  // Helper to map API status to colors
  const getStatusInfo = (status) => {
    switch (status?.toUpperCase()) {
      case 'ACTIVE': return { color: '#22c55e', bg: '#22c55e10' };
      case 'MAINTENANCE': return { color: '#f59e0b', bg: '#f59e0b10' };
      case 'CLOSED': return { color: '#64748b', bg: '#64748b10' };
      default: return { color: '#64748b', bg: '#64748b10' };
    }
  };

  const statusInfo = getStatusInfo(facility.status);
  const occupancyPercent = facility.maxCapacity > 0 ? Math.round((Math.random() * 100)) + '%' : '0%'; // Mock occupancy for now
  return (
    <div style={{
      background: '#fff',
      borderRadius: '24px',
      overflow: 'hidden',
      border: '1px solid #f1f5f9',
      display: 'flex',
      height: '100%'
    }}>
      {/* Left: Image or Placeholder */}
      <div style={{ width: '40%', position: 'relative', background: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {facility.image ? (
          <img
            src={facility.image}
            alt={facility.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', color: '#cbd5e1' }}>
            <ImageIcon size={40} strokeWidth={1.5} />
            <span style={{ fontSize: '0.625rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>No Image</span>
          </div>
        )}
      </div>

      {/* Right: Info */}
      <div style={{ width: '60%', padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
          <span style={{ fontSize: '0.625rem', fontWeight: 700, color: '#94a3b8', letterSpacing: '0.05em' }}>{facility.id ? `ZONE-${facility.id.slice(-4).toUpperCase()}` : 'ID-PENDING'}</span>
          <span style={{
            fontSize: '0.625rem',
            fontWeight: 800,
            color: statusInfo.color,
            background: statusInfo.bg,
            padding: '0.125rem 0.5rem',
            borderRadius: '4px',
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem'
          }}>
            <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'currentColor' }}></span> {facility.status || 'ACTIVE'}
          </span>
        </div>

        <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.5rem' }}>{facility.name}</h3>
        <p style={{ fontSize: '0.8125rem', color: '#64748b', fontWeight: 500, lineHeight: 1.5, marginBottom: '1.5rem', flex: 1 }}>
          {facility.description}
        </p>

        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#0f172a' }}>Live Occupancy</span>
            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#0f172a' }}>{occupancyPercent}</span>
              <div style={{ fontSize: '0.625rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase' }}>CAPACITY</div>
            </div>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: statusInfo.color }}>{facility.maxCapacity} Max</span>
          </div>
          <div style={{ height: '6px', background: '#f1f5f9', borderRadius: '3px', position: 'relative' }}>
            <div style={{
              position: 'absolute',
              left: 0,
              top: 0,
              height: '100%',
              width: occupancyPercent,
              background: facility.status === 'ACTIVE' && parseInt(occupancyPercent) > 90 ? '#f43f5e' : (facility.status === 'ACTIVE' ? '#facc15' : statusInfo.color),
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
  const navigate = useNavigate();
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 5,
    totalFacilities: 0,
    totalPages: 0
  });

  const fetchFacilities = async (page) => {
    setLoading(true);
    try {
      const data = await getAllFacilities(page, pagination.limit);
      setFacilities(data.data || []);
      if (data.pagination) {
        setPagination(prev => ({
          ...prev,
          page: data.pagination.currentPage,
          totalFacilities: data.pagination.totalItems,
          totalPages: data.pagination.totalPages
        }));
      }
    } catch (err) {
      setError(err.message || 'Failed to load facilities');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFacilities(1);
  }, []);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      fetchFacilities(newPage);
    }
  };

  if (loading && facilities.length === 0) {
    return (
      <div style={{ display: 'flex', background: '#f8fafc', minHeight: '100vh' }}>
        <Sidebar />
        <main style={{ marginLeft: '260px', flex: 1, padding: '2.5rem 4rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ fontSize: '1.25rem', fontWeight: 600, color: '#64748b' }}>Loading facilities...</div>
        </main>
      </div>
    );
  }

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
          <button
            onClick={() => navigate('/facility/add')}
            style={{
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

        {error && (
          <div style={{ background: '#fee2e2', color: '#f43f5e', padding: '1rem', borderRadius: '12px', marginBottom: '2rem', fontWeight: 600 }}>
            {error}
          </div>
        )}

        {/* Facility Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '3rem' }}>
          {facilities.map((facility, i) => (
            <FacilityCard key={facility.id || i} facility={facility} />
          ))}
          {facilities.length === 0 && !loading && (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem', background: '#fff', borderRadius: '24px', border: '1px solid #f1f5f9' }}>
              <h3 style={{ color: '#0f172a', fontSize: '1.25rem', fontWeight: 700 }}>No facilities found</h3>
              <p style={{ color: '#64748b', marginTop: '0.5rem' }}>Create your first facility to get started.</p>
            </div>
          )}
        </div>

        {/* Pagination Controls */}
        {pagination.totalPages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', marginTop: '2rem' }}>
            <button
              onClick={() => handlePageChange(pagination.page - 1)}
              disabled={pagination.page === 1}
              style={{
                background: '#fff',
                border: '1px solid #e2e8f0',
                padding: '0.5rem',
                borderRadius: '8px',
                color: pagination.page === 1 ? '#cbd5e1' : '#0f172a',
                cursor: pagination.page === 1 ? 'not-allowed' : 'pointer',
                width: 'auto'
              }}
            >
              <ChevronLeft size={20} />
            </button>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {[...Array(pagination.totalPages)].map((_, i) => (
                <button
                  key={i + 1}
                  onClick={() => handlePageChange(i + 1)}
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '8px',
                    border: 'none',
                    background: pagination.page === i + 1 ? '#f43f5e' : '#fff',
                    color: pagination.page === i + 1 ? '#fff' : '#0f172a',
                    fontWeight: 700,
                    cursor: 'pointer',
                    boxShadow: pagination.page === i + 1 ? '0 4px 12px rgba(244, 63, 94, 0.2)' : 'none'
                  }}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            <button
              onClick={() => handlePageChange(pagination.page + 1)}
              disabled={pagination.page === pagination.totalPages}
              style={{
                background: '#fff',
                border: '1px solid #e2e8f0',
                padding: '0.5rem',
                borderRadius: '8px',
                color: pagination.page === pagination.totalPages ? '#cbd5e1' : '#0f172a',
                cursor: pagination.page === pagination.totalPages ? 'not-allowed' : 'pointer',
                width: 'auto'
              }}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default Facility;
