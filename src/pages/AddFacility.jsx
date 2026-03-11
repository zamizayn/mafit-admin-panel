import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { Upload, Clock, Plus, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createFacility } from '../services/facilityService';

const AddFacility = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    image: '',
    maxCapacity: 0,
    operatingHours: [
      { dayRange: 'Mon - Fri', openTime: '', closeTime: '' },
      { dayRange: 'Saturday', openTime: '', closeTime: '' },
      { dayRange: 'Sunday', openTime: '', closeTime: '' }
    ],
    equipment: []
  });

  const [validationErrors, setValidationErrors] = useState({});

  const validateForm = () => {
    const errors = {};
    if (!formData.name || formData.name.trim().length < 3) {
      errors.name = 'Facility name must be at least 3 characters long';
    }
    if (!formData.description || formData.description.trim().length < 10) {
      errors.description = 'Description must be at least 10 characters long';
    }
    if (!formData.maxCapacity || formData.maxCapacity <= 0) {
      errors.maxCapacity = 'Maximum capacity must be greater than 0';
    }

    formData.equipment.forEach((item, index) => {
      if (!item.name || item.name.trim() === '') {
        errors[`equipment_${index}_name`] = 'Equipment name is required';
      }
      if (!item.category || item.category.trim() === '') {
        errors[`equipment_${index}_category`] = 'Category is required';
      }
      if (item.quantity <= 0) {
        errors[`equipment_${index}_quantity`] = 'Quantity must be > 0';
      }
    });

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user types
    if (validationErrors[field]) {
      setValidationErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleEquipmentChange = (index, field, value) => {
    const newEquipment = [...formData.equipment];
    newEquipment[index][field] = field === 'quantity' ? parseInt(value) || 0 : value;
    setFormData(prev => ({ ...prev, equipment: newEquipment }));

    // Clear equipment error
    const errorKey = `equipment_${index}_${field}`;
    if (validationErrors[errorKey]) {
      setValidationErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[errorKey];
        return newErrors;
      });
    }
  };

  const addEquipment = () => {
    setFormData(prev => ({
      ...prev,
      equipment: [...prev.equipment, { name: '', category: '', quantity: 0 }]
    }));
  };

  const removeEquipment = (index) => {
    const newEquipment = formData.equipment.filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, equipment: newEquipment }));
    // Clear associated errors
    setValidationErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors[`equipment_${index}_name`];
      delete newErrors[`equipment_${index}_category`];
      delete newErrors[`equipment_${index}_quantity`];
      return newErrors;
    });
  };

  const handleOperatingHoursChange = (index, field, value) => {
    const newHours = [...formData.operatingHours];
    newHours[index][field] = value;
    setFormData(prev => ({ ...prev, operatingHours: newHours }));
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setLoading(true);
    setError(null);
    try {
      await createFacility(formData);
      navigate('/facility');
    } catch (err) {
      setError(err.message || 'Failed to create facility');
    } finally {
      setLoading(false);
    }
  };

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
            <button
              onClick={handleSubmit}
              disabled={loading}
              style={{
                background: loading ? '#e2e8f0' : '#facc15',
                color: '#000',
                padding: '0.75rem 1.5rem',
                borderRadius: '12px',
                fontWeight: 800,
                border: 'none',
                width: 'auto',
                cursor: loading ? 'not-allowed' : 'pointer'
              }}
            >
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>

        {error && (
          <div style={{ background: '#fee2e2', color: '#f43f5e', padding: '1rem', borderRadius: '12px', marginBottom: '2rem', fontWeight: 600 }}>
            {error}
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* General Information */}
          <section style={{ background: '#fff', borderRadius: '24px', padding: '2.5rem', border: '1px solid #f1f5f9' }}>
            <h2 style={{ fontSize: '1.125rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.5rem' }}>General Information</h2>
            <p style={{ fontSize: '0.875rem', color: '#94a3b8', fontWeight: 500, marginBottom: '2rem' }}>Basic details and visual representation of the facility area.</p>

            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '3rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Facility Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '1rem',
                      borderRadius: '12px',
                      border: validationErrors.name ? '1px solid #f43f5e' : '1px solid #e2e8f0',
                      background: '#f8fafc',
                      fontWeight: 600,
                      color: '#1e293b'
                    }}
                  />
                  {validationErrors.name && <div style={{ color: '#f43f5e', fontSize: '0.75rem', marginTop: '0.25rem', fontWeight: 600 }}>{validationErrors.name}</div>}
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Description</label>
                  <textarea
                    rows="4"
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '1rem',
                      borderRadius: '12px',
                      border: validationErrors.description ? '1px solid #f43f5e' : '1px solid #e2e8f0',
                      background: '#f8fafc',
                      fontWeight: 600,
                      color: '#1e293b',
                      resize: 'none'
                    }}
                  />
                  {validationErrors.description && <div style={{ color: '#f43f5e', fontSize: '0.75rem', marginTop: '0.25rem', fontWeight: 600 }}>{validationErrors.description}</div>}
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Floor Image URL</label>
                <div style={{
                  width: '100%',
                  height: '240px',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  position: 'relative',
                  border: '1px solid #e2e8f0'
                }}>
                  <img src={formData.image} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.1)' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.5rem', cursor: 'pointer' }}>
                      <Upload size={24} color="#64748b" />
                    </div>
                    <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#fff' }}>Change Image</span>
                  </div>
                </div>
                <input
                  type="text"
                  value={formData.image}
                  onChange={(e) => handleInputChange('image', e.target.value)}
                  placeholder="Paste image URL here"
                  style={{ width: '100%', padding: '0.75rem', marginTop: '1rem', borderRadius: '8px', border: '1px solid #e2e8f0', background: '#f8fafc', fontSize: '0.75rem' }}
                />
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
                    <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#0f172a' }}>Maximum Capacity</div>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 500 }}>Live monitoring enabled</div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.25rem' }}>
                    <input
                      type="number"
                      value={formData.maxCapacity}
                      onChange={(e) => handleInputChange('maxCapacity', parseInt(e.target.value) || 0)}
                      style={{
                        width: '80px',
                        padding: '0.5rem',
                        borderRadius: '8px',
                        border: validationErrors.maxCapacity ? '1px solid #f43f5e' : '1px solid #e2e8f0',
                        background: '#f8fafc',
                        fontWeight: 800,
                        textAlign: 'center',
                        fontSize: '1.5rem'
                      }}
                    />
                    {validationErrors.maxCapacity && <div style={{ color: '#f43f5e', fontSize: '0.625rem', fontWeight: 600 }}>{validationErrors.maxCapacity}</div>}
                  </div>
                </div>
                <div style={{ height: '8px', background: '#f1f5f9', borderRadius: '4px', position: 'relative' }}>
                  <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: '100%', background: '#facc15', borderRadius: '4px' }} />
                </div>
              </div>

              <p style={{ fontSize: '0.875rem', color: '#64748b', fontWeight: 500 }}>Define the maximum number of members allowed in this zone at any time.</p>
            </section>

            {/* Operating Hours */}
            <section style={{ background: '#fff', borderRadius: '24px', padding: '2.5rem', border: '1px solid #f1f5f9' }}>
              <h2 style={{ fontSize: '1.125rem', fontWeight: 800, color: '#0f172a', marginBottom: '2rem' }}>Operating Hours</h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {formData.operatingHours.map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#64748b' }}>{item.dayRange}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ position: 'relative' }}>
                        <input
                          type="time"
                          value={item.openTime}
                          onChange={(e) => handleOperatingHoursChange(i, 'openTime', e.target.value)}
                          onClick={(e) => e.target.showPicker && e.target.showPicker()}
                          style={{ 
                            width: '140px', 
                            padding: '0.625rem 2.25rem 0.625rem 0.75rem', 
                            borderRadius: '8px', 
                            border: '1px solid #e2e8f0', 
                            background: '#f8fafc', 
                            fontSize: '0.875rem', 
                            fontWeight: 700,
                            color: '#1e293b',
                            cursor: 'pointer'
                          }}
                        />
                        <Clock size={14} style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b', pointerEvents: 'none' }} />
                      </div>
                      <span style={{ color: '#cbd5e1' }}>-</span>
                      <div style={{ position: 'relative' }}>
                        <input
                          type="time"
                          value={item.closeTime}
                          onChange={(e) => handleOperatingHoursChange(i, 'closeTime', e.target.value)}
                          onClick={(e) => e.target.showPicker && e.target.showPicker()}
                          style={{ 
                            width: '140px', 
                            padding: '0.625rem 2.25rem 0.625rem 0.75rem', 
                            borderRadius: '8px', 
                            border: '1px solid #e2e8f0', 
                            background: '#f8fafc', 
                            fontSize: '0.875rem', 
                            fontWeight: 700,
                            color: '#1e293b',
                            cursor: 'pointer'
                          }}
                        />
                        <Clock size={14} style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b', pointerEvents: 'none' }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <p style={{ marginTop: '1.5rem', color: '#94a3b8', fontSize: '0.75rem', fontWeight: 500 }}>Standard gym hours applied. Use the API to configure custom ranges.</p>
            </section>
          </div>

          {/* Equipment Management */}
          <section style={{ background: '#fff', borderRadius: '24px', padding: '2.5rem', border: '1px solid #f1f5f9' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
              <div>
                <h2 style={{ fontSize: '1.125rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.25rem' }}>Equipment Management</h2>
                <p style={{ fontSize: '0.875rem', color: '#94a3b8', fontWeight: 500 }}>Track and manage inventory on this floor.</p>
              </div>
              <button
                onClick={addEquipment}
                style={{ background: '#f1f5f9', color: '#0f172a', padding: '0.625rem 1.25rem', borderRadius: '10px', fontSize: '0.875rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem', border: 'none', width: 'auto' }}>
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
                {formData.equipment.map((item, i) => (
                  <tr key={i} style={{ borderTop: '1px solid #f8fafc' }}>
                    <td style={{ padding: '1.25rem 0' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <span style={{ fontSize: '1rem' }}>🏋️</span>
                        </div>
                        <div style={{ flex: 1 }}>
                          <input
                            type="text"
                            value={item.name}
                            onChange={(e) => handleEquipmentChange(i, 'name', e.target.value)}
                            placeholder="Equipment Name"
                            style={{
                              border: validationErrors[`equipment_${i}_name`] ? '1px solid #f43f5e' : 'none',
                              borderRadius: '4px',
                              background: 'transparent',
                              fontSize: '0.875rem',
                              fontWeight: 700,
                              color: '#1e293b',
                              width: '100%',
                              padding: '2px 4px'
                            }}
                          />
                          {validationErrors[`equipment_${i}_name`] && <div style={{ color: '#f43f5e', fontSize: '0.625rem', fontWeight: 600 }}>{validationErrors[`equipment_${i}_name`]}</div>}
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '1.25rem 0' }}>
                      <input
                        type="text"
                        value={item.category}
                        onChange={(e) => handleEquipmentChange(i, 'category', e.target.value)}
                        placeholder="Category"
                        style={{
                          border: validationErrors[`equipment_${i}_category`] ? '1px solid #f43f5e' : 'none',
                          borderRadius: '4px',
                          background: 'transparent',
                          fontSize: '0.875rem',
                          fontWeight: 600,
                          color: '#64748b',
                          width: '100%',
                          padding: '2px 4px'
                        }}
                      />
                      {validationErrors[`equipment_${i}_category`] && <div style={{ color: '#f43f5e', fontSize: '0.625rem', fontWeight: 600 }}>{validationErrors[`equipment_${i}_category`]}</div>}
                    </td>
                    <td style={{ padding: '1.25rem 0' }}>
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => handleEquipmentChange(i, 'quantity', e.target.value)}
                        style={{
                          border: validationErrors[`equipment_${i}_quantity`] ? '1px solid #f43f5e' : 'none',
                          borderRadius: '4px',
                          background: 'transparent',
                          fontSize: '0.875rem',
                          fontWeight: 800,
                          color: '#0f172a',
                          width: '60px',
                          padding: '2px 4px'
                        }}
                      />
                      {validationErrors[`equipment_${i}_quantity`] && <div style={{ color: '#f43f5e', fontSize: '0.625rem', fontWeight: 600 }}>{validationErrors[`equipment_${i}_quantity`]}</div>}
                    </td>
                    <td style={{ padding: '1.25rem 0' }}>
                      <button
                        onClick={() => removeEquipment(i)}
                        style={{ background: '#f1f5f9', color: '#94a3b8', padding: '0.5rem', borderRadius: '8px', border: 'none', width: 'auto' }}>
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
