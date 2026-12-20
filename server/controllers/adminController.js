import User from '../models/User.js';
import ApiError from '../utils/ApiError.js';
import asyncHandler from '../utils/asyncHandler.js';

// GET /api/admin/recruiters/pending
export const getPendingRecruiters = asyncHandler(async (req, res) => {
  const recruiters = await User.find({ role: 'recruiter', isApproved: false }).select('-password');

  res.status(200).json({
    success: true,
    count: recruiters.length,
    recruiters,
  });
});

// PATCH /api/admin/recruiters/:id/approve
export const approveRecruiter = asyncHandler(async (req, res) => {
  const recruiter = await User.findOne({ _id: req.params.id, role: 'recruiter' });

  if (!recruiter) {
    throw new ApiError(404, 'Recruiter not found');
  }

  if (recruiter.isApproved) {
    throw new ApiError(400, 'Recruiter is already approved');
  }

  recruiter.isApproved = true;
  await recruiter.save();

  res.status(200).json({
    success: true,
    message: 'Recruiter approved successfully',
    recruiter: {
      id: recruiter._id,
      name: recruiter.name,
      email: recruiter.email,
      isApproved: recruiter.isApproved,
    },
  });
});