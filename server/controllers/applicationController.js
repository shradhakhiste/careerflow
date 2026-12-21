import Application from '../models/Application.js';
import Job from '../models/Job.js';
import StudentProfile from '../models/StudentProfile.js';
import checkEligibility from '../services/eligibility.js';
import ApiError from '../utils/ApiError.js';
import asyncHandler from '../utils/asyncHandler.js';

// POST /api/applications/:jobId (student only)
export const applyToJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.jobId);

  if (!job) {
    throw new ApiError(404, 'Job not found');
  }

  if (job.status !== 'open' || job.deadline < new Date()) {
    throw new ApiError(400, 'This job is closed for applications');
  }

  const profile = await StudentProfile.findOne({ user: req.user._id });

  if (!profile) {
    throw new ApiError(400, 'Create your student profile before applying');
  }

  const { isEligible, reasons } = checkEligibility(profile, job);

  if (!isEligible) {
    throw new ApiError(403, `Not eligible: ${reasons.join('. ')}`);
  }

  try {
    const application = await Application.create({
      student: req.user._id,
      job: job._id,
      statusHistory: [{ status: 'applied' }],
    });

    res.status(201).json({
      success: true,
      application,
    });
  } catch (error) {
    // 11000 = duplicate key, the unique index caught a second apply
    if (error.code === 11000) {
      throw new ApiError(409, 'You have already applied to this job');
    }
    throw error;
  }
});