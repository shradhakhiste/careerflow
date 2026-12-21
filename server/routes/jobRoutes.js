import express from 'express';
import { createJob, getJobs } from '../controllers/jobController.js';
import { protect } from '../middleware/auth.js';
import requireRole from '../middleware/requireRole.js';

const router = express.Router();

router.use(protect);

router.get('/', getJobs);
router.post('/', requireRole('recruiter'), createJob);

export default router;