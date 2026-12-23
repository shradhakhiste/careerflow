import Job from '../models/Job.js';
import RecruiterProfile from '../models/RecruiterProfile.js';
import ApiError from '../utils/ApiError.js';
import asyncHandler from '../utils/asyncHandler.js';

// POST /api/jobs (recruiter only)
export const createJob = asyncHandler(async (req, res) => {
  const profile = await RecruiterProfile.findOne({ user: req.user._id });

  if (!profile) {
    throw new ApiError(400, 'Create your recruiter profile before posting a job');
  }

  const job = await Job.create({
    ...req.body,
    recruiter: req.user._id,
    companyName: profile.companyName,
  });

  res.status(201).json({
    success: true,
    job,
  });
});

// GET /api/jobs (any logged-in user)
export const getJobs = asyncHandler(async (req, res) => {
  const jobs = await Job.find({ status: 'open' })
    .sort({ deadline: 1 })
    .select('-__v');

  res.status(200).json({
    success: true,
    count: jobs.length,
    jobs,
  });
}); 
// GET /api/jobs/mine (recruiter only, own jobs incl. closed)
export const getMyJobs = asyncHandler(async (req, res) => {
  const jobs = await Job.find({ recruiter: req.user._id }).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: jobs.length,
    jobs,
  });
});

// PATCH /api/jobs/:id/close (recruiter who owns the job)
export const closeJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id);

  if (!job) {
    throw new ApiError(404, 'Job not found');
  }

  if (job.recruiter.toString() !== req.user._id.toString()) {
    throw new ApiError(403, 'You can only close your own jobs');
  }

  if (job.status === 'closed') {
    throw new ApiError(400, 'Job is already closed');
  }

  job.status = 'closed';
  await job.save();

  res.status(200).json({
    success: true,
    message: 'Job closed successfully',
    job,
  });
});