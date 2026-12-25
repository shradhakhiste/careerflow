import express from 'express';
import { getPendingRecruiters, approveRecruiter,
  getStudents,
  setStudentActive, } from '../controllers/adminController.js';
import { protect } from '../middleware/auth.js';
import requireRole from '../middleware/requireRole.js';

const router = express.Router();

// Every admin route needs login AND admin role
router.use(protect, requireRole('admin'));

router.get('/recruiters/pending', getPendingRecruiters);
router.patch('/recruiters/:id/approve', approveRecruiter);
router.get('/students', getStudents);
router.patch('/students/:id/active', setStudentActive);

export default router;