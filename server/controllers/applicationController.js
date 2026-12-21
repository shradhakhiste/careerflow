import Application from '../models/Application.js';
import Job from '../models/Job.js';
import StudentProfile from '../models/StudentProfile.js';
import checkEligibility from '../services/eligibility.js';
import { canTransition, allowedNextStatuses } from '../services/applicationStatus.js';
import ApiError from '../utils/ApiError.js';
import asyncHandler from '../utils/asyncHandler.js';
import { notify } from '../services/notify.js';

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

// GET /api/applications/my (student only)
export const getMyApplications = asyncHandler(async (req, res) => {
  const applications = await Application.find({ student: req.user._id })
    .populate('job', 'title companyName package deadline')
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: applications.length,
    applications,
  });
});

// GET /api/applications/job/:jobId (recruiter who owns the job)
export const getJobApplications = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.jobId);

  if (!job) {
    throw new ApiError(404, 'Job not found');
  }

  if (job.recruiter.toString() !== req.user._id.toString()) {
    throw new ApiError(403, 'You can only view applicants of your own jobs');
  }

  const applications = await Application.find({ job: job._id })
    .populate('student', 'name email')
    .sort({ createdAt: 1 });

  res.status(200).json({
    success: true,
    count: applications.length,
    applications,
  });
});


// PATCH /api/applications/:id/status (recruiter who owns the job)
export const updateApplicationStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;

  const application = await Application.findById(req.params.id);

  if (!application) {
    throw new ApiError(404, 'Application not found');
  }

  const job = await Job.findById(application.job);

  if (job.recruiter.toString() !== req.user._id.toString()) {
    throw new ApiError(403, 'You can only update applications of your own jobs');
  }

  if (status === 'interview_scheduled') {
    throw new ApiError(
      400,
      'Use the interview scheduling endpoint (POST /api/interviews) to set interview_scheduled'
    );
  }

  if (!canTransition(application.status, status)) {
    throw new ApiError(
      400,
      `Cannot change status from ${application.status} to ${status}. Allowed: ${
        allowedNextStatuses(application.status).join(', ') || 'none (final status)'
      }`
    );
  }

  application.status = status;
  application.statusHistory.push({ status });
  await application.save();

  await notify(
    application.student,
    `Your application status has changed to ${status}`,
    'status_change'
  );

  res.status(200).json({
    success: true,
    message: `Status updated to ${status}`,
    application,
  });
});