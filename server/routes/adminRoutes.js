import express from 'express';
import { getPendingRecruiters, approveRecruiter } from '../controllers/adminController.js';
import { protect } from '../middleware/auth.js';
import requireRole from '../middleware/requireRole.js';

const router = express.Router();

// Every admin route needs login AND admin role
router.use(protect, requireRole('admin'));

router.get('/recruiters/pending', getPendingRecruiters);
router.patch('/recruiters/:id/approve', approveRecruiter);

export default router;