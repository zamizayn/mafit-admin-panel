import api from './api';

export const createFacility = async (facilityData) => {
  try {
    const response = await api.post('/facilities', facilityData);
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : new Error('Network error');
  }
};

export const getAllFacilities = async (page = 1, limit = 5) => {
  try {
    const response = await api.get(`/facilities?page=${page}&limit=${limit}`);
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : new Error('Network error');
  }
};
