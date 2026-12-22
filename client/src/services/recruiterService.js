import api from './api.js';

export const getMyJobs = async () => {
  const { data } = await api.get('/jobs/mine');
  return data.jobs;
};

export const createJob = async (payload) => {
  const { data } = await api.post('/jobs', payload);
  return data.job;
};

export const getJobApplicants = async (jobId) => {
  const { data } = await api.get(`/applications/job/${jobId}`);
  return data.applications;
};