import api from './api.js';

export const loginUser = async (email, password) => {
  const { data } = await api.post('/auth/login', { email, password });
  return data.user;
};

export const registerUser = async (payload) => {
  const { data } = await api.post('/auth/register', payload);
  return data.user;
};

export const getCurrentUser = async () => {
  const { data } = await api.get('/auth/me');
  return data.user;
};

export const logoutUser = async () => {
  await api.post('/auth/logout');
};