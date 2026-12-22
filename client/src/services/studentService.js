import api from './api.js';

export const getMyApplications = async () => {
  const { data } = await api.get('/applications/my');
  return data.applications;
};

export const getMyInterviews = async () => {
  const { data } = await api.get('/interviews/my');
  return data.interviews;
};

export const getStudentProfile = async () => {
  const { data } = await api.get('/students/profile');
  return data.profile;
};