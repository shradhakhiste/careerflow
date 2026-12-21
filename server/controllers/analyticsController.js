import User from '../models/User.js';
import Job from '../models/Job.js';
import Application from '../models/Application.js';
import StudentProfile from '../models/StudentProfile.js';
import asyncHandler from '../utils/asyncHandler.js';

// GET /api/admin/analytics/overview
export const getOverview = asyncHandler(async (req, res) => {
  const [students, recruiters, approvedRecruiters, jobs, openJobs, applications, selected] =
    await Promise.all([
      User.countDocuments({ role: 'student' }),
      User.countDocuments({ role: 'recruiter' }),
      User.countDocuments({ role: 'recruiter', isApproved: true }),
      Job.countDocuments(),
      Job.countDocuments({ status: 'open' }),
      Application.countDocuments(),
      Application.countDocuments({ status: 'selected' }),
    ]);

  res.status(200).json({
    success: true,
    overview: {
      students,
      recruiters,
      approvedRecruiters,
      pendingRecruiters: recruiters - approvedRecruiters,
      jobs,
      openJobs,
      applications,
      selected,
    },
  });
});

// GET /api/admin/analytics/branch-wise
export const getBranchWise = asyncHandler(async (req, res) => {
  const branchStats = await Application.aggregate([
    { $match: { status: 'selected' } },
    {
      $lookup: {
        from: 'studentprofiles',
        localField: 'student',
        foreignField: 'user',
        as: 'profile',
      },
    },
    { $unwind: '$profile' },
    {
      $group: {
        _id: '$profile.branch',
        selectedCount: { $sum: 1 },
      },
    },
    { $sort: { selectedCount: -1 } },
    {
      $project: {
        _id: 0,
        branch: '$_id',
        selectedCount: 1,
      },
    },
  ]);

  res.status(200).json({
    success: true,
    branchStats,
  });
});

// GET /api/admin/analytics/job-wise
export const getJobWise = asyncHandler(async (req, res) => {
  const jobStats = await Application.aggregate([
    {
      $group: {
        _id: '$job',
        applicants: { $sum: 1 },
        selected: {
          $sum: { $cond: [{ $eq: ['$status', 'selected'] }, 1, 0] },
        },
      },
    },
    {
      $lookup: {
        from: 'jobs',
        localField: '_id',
        foreignField: '_id',
        as: 'job',
      },
    },
    { $unwind: '$job' },
    {
      $project: {
        _id: 0,
        jobId: '$_id',
        title: '$job.title',
        companyName: '$job.companyName',
        applicants: 1,
        selected: 1,
      },
    },
    { $sort: { applicants: -1 } },
  ]);

  res.status(200).json({
    success: true,
    jobStats,
  });
});