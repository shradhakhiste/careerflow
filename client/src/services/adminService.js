import api from './api.js';

export const getOverview = async () => {
  const { data } = await api.get('/admin/analytics/overview');
  return data.overview;
};

export const getPendingRecruiters = async () => {
  const { data } = await api.get('/admin/recruiters/pending');
  return data.recruiters;
};

export const approveRecruiter = async (recruiterId) => {
  const { data } = await api.patch(`/admin/recruiters/${recruiterId}/approve`);
  return data.recruiter;
};

export const getBranchStats = async () => {
  const { data } = await api.get('/admin/analytics/branch-wise');
  return data.branchStats;
};

export const getJobStats = async () => {
  const { data } = await api.get('/admin/analytics/job-wise');
  return data.jobStats;
};

export const getStudents = async () => {
  const { data } = await api.get('/admin/students');
  return data.students;
};

export const setStudentActive = async (studentId, isActive) => {
  const { data } = await api.patch(`/admin/students/${studentId}/active`, { isActive });
  return data.student;
};