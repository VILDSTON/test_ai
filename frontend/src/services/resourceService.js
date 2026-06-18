import api from './api.js';

export const getResources = async ({ page = 1, limit = 10 } = {}) => {
  const { data } = await api.get('/resources', { params: { page, limit } });
  return data.data;
};

export const getResource = async (id) => {
  const { data } = await api.get(`/resources/${id}`);
  return data.data.item;
};

export const createResource = async (payload) => {
  const { data } = await api.post('/resources', payload);
  return data.data.item;
};

export const updateResource = async (id, payload) => {
  const { data } = await api.put(`/resources/${id}`, payload);
  return data.data.item;
};

export const deleteResource = async (id) => {
  const { data } = await api.delete(`/resources/${id}`);
  return data.data;
};
