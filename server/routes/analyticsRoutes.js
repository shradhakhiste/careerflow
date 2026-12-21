import express from 'express';
import { getOverview, getBranchWise, getJobWise } from '../controllers/analyticsController.js';
import { protect } from '../middleware/auth.js';
import requireRole from '../middleware/requireRole.js';

const router = express.Router();

router.use(protect, requireRole('admin'));

router.get('/overview', getOverview);
router.get('/branch-wise', getBranchWise);
router.get('/job-wise', getJobWise);

export default router;