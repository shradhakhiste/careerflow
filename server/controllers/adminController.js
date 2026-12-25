import User from '../models/User.js';
import ApiError from '../utils/ApiError.js';
import asyncHandler from '../utils/asyncHandler.js';
import StudentProfile from '../models/StudentProfile.js';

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
// GET /api/admin/students
export const getStudents = asyncHandler(async (req, res) => {
  const students = await User.find({ role: 'student' }).select('-password');
  const profiles = await StudentProfile.find({
    user: { $in: students.map((s) => s._id) },
  });

  const profileMap = new Map(profiles.map((p) => [p.user.toString(), p]));

  const result = students.map((s) => ({
    _id: s._id,
    name: s.name,
    email: s.email,
    isActive: s.isActive,
    profile: profileMap.get(s._id.toString()) || null,
  }));

  res.status(200).json({
    success: true,
    count: result.length,
    students: result,
  });
});

// PATCH /api/admin/students/:id/active (toggle)
export const setStudentActive = asyncHandler(async (req, res) => {
  const { isActive } = req.body;

  if (typeof isActive !== 'boolean') {
    throw new ApiError(400, 'isActive must be true or false');
  }

  const student = await User.findOne({ _id: req.params.id, role: 'student' });

  if (!student) {
    throw new ApiError(404, 'Student not found');
  }

  student.isActive = isActive;
  await student.save();

  res.status(200).json({
    success: true,
    message: `Student ${isActive ? 'activated' : 'deactivated'} successfully`,
    student: {
      id: student._id,
      name: student.name,
      email: student.email,
      isActive: student.isActive,
    },
  });
});
