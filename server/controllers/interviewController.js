import Interview from '../models/Interview.js';
import Application from '../models/Application.js';
import Job from '../models/Job.js';
import { canTransition } from '../services/applicationStatus.js';
import ApiError from '../utils/ApiError.js';
import asyncHandler from '../utils/asyncHandler.js';

// POST /api/interviews (recruiter who owns the job)
export const scheduleInterview = asyncHandler(async (req, res) => {
  const { applicationId, scheduledAt, mode, location } = req.body;

  if (!applicationId || !scheduledAt || !mode) {
    throw new ApiError(400, 'applicationId, scheduledAt and mode are required');
  }

  const application = await Application.findById(applicationId);

  if (!application) {
    throw new ApiError(404, 'Application not found');
  }

  const job = await Job.findById(application.job);

  if (job.recruiter.toString() !== req.user._id.toString()) {
    throw new ApiError(403, 'You can only schedule interviews for your own jobs');
  }

  if (!canTransition(application.status, 'interview_scheduled')) {
    throw new ApiError(
      400,
      `Cannot schedule interview when status is ${application.status}. Shortlist the student first`
    );
  }

  const interview = await Interview.create({
    application: application._id,
    job: job._id,
    student: application.student,
    recruiter: req.user._id,
    scheduledAt,
    mode,
    location,
  });

  application.status = 'interview_scheduled';
  application.statusHistory.push({ status: 'interview_scheduled' });
  await application.save();

  res.status(201).json({
    success: true,
    interview,
  });
});

// GET /api/interviews/my (student only)
export const getMyInterviews = asyncHandler(async (req, res) => {
  const interviews = await Interview.find({ student: req.user._id })
    .populate('job', 'title companyName')
    .sort({ scheduledAt: 1 });

  res.status(200).json({
    success: true,
    count: interviews.length,
    interviews,
  });
});