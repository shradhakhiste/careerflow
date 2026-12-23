import StudentProfile from '../models/StudentProfile.js';
import ApiError from '../utils/ApiError.js';
import asyncHandler from '../utils/asyncHandler.js';

// POST /api/students/profile
export const createProfile = asyncHandler(async (req, res) => {
  const existing = await StudentProfile.findOne({ user: req.user._id });

  if (existing) {
    throw new ApiError(409, 'Profile already exists. Use update instead');
  }

  const profile = await StudentProfile.create({
    ...req.body,
    user: req.user._id,
  });

  res.status(201).json({
    success: true,
    profile,
  });
});

// GET /api/students/profile
export const getMyProfile = asyncHandler(async (req, res) => {
  const profile = await StudentProfile.findOne({ user: req.user._id });

  if (!profile) {
    throw new ApiError(404, 'Profile not found');
  }

  res.status(200).json({
    success: true,
    profile,
  });
});
// PUT /api/students/profile (student only)
export const updateProfile = asyncHandler(async (req, res) => {
  const profile = await StudentProfile.findOneAndUpdate(
    { user: req.user._id },
    { $set: req.body },
    {returnDocument: 'after' , runValidators: true }
  );

  if (!profile) {
    throw new ApiError(404, 'Profile not found. Create it first');
  }

  res.status(200).json({
    success: true,
    profile,
  });
});