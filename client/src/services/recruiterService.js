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

export const getRecruiterProfile = async () => {
  const { data } = await api.get('/recruiters/profile');
  return data.profile;
};

export const updateRecruiterProfile = async (payload) => {
  const { data } = await api.put('/recruiters/profile', payload);
  return data.profile;
};

export const scheduleInterview = async (payload) => {
  const { data } = await api.post('/interviews', payload);
  return data.interview;
};
export const createRecruiterProfile = async (payload) => {
  const { data } = await api.post('/recruiters/profile', payload);
  return data.profile;
};