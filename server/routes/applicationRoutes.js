import express from 'express';
import { applyToJob } from '../controllers/applicationController.js';
import { protect } from '../middleware/auth.js';
import requireRole from '../middleware/requireRole.js';

const router = express.Router();

// Only logged-in students can apply
router.use(protect, requireRole('student'));

router.post('/:jobId', applyToJob);

export default router;