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

export const getJobs = async () => {
  const { data } = await api.get('/jobs');
  return data.jobs;
};

export const applyToJob = async (jobId) => {
  const { data } = await api.post(`/applications/${jobId}`);
  return data.application;
};
export const getAppliedJobIds = async () => {
  const applications = await getMyApplications();
  return applications.map((a) => a.job._id);
};

export const updateStudentProfile = async (payload) => {
  const { data } = await api.put('/students/profile', payload);
  return data.profile;
};

export const createStudentProfile = async (payload) => {
  const { data } = await api.post('/students/profile', payload);
  return data.profile;
};