import ApiError from '../utils/ApiError.js';

// Use after protect. Example: requireRole('admin', 'recruiter')
const requireRole = (...allowedRoles) => (req, res, next) => {
  if (!req.user || !allowedRoles.includes(req.user.role)) {
    throw new ApiError(403, 'You do not have permission to access this resource');
  }
  next();
};

export default requireRole;