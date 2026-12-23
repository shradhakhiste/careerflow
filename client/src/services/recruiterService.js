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

export const updateApplicationStatus = async (applicationId, status) => {
  const { data } = await api.patch(`/applications/${applicationId}/status`, { status });
  return data.application;
};

export const closeJob = async (jobId) => {
  const { data } = await api.patch(`/jobs/${jobId}/close`);
  return data.job;
};