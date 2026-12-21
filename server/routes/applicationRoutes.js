import express from 'express';
import {
  applyToJob,
  getMyApplications,
  getJobApplications,
  updateApplicationStatus,
} from '../controllers/applicationController.js';
import { protect } from '../middleware/auth.js';
import requireRole from '../middleware/requireRole.js';

const router = express.Router();

// Every route here needs login. Role is checked per route.
router.use(protect);

router.get('/my', requireRole('student'), getMyApplications);
router.post('/:jobId', requireRole('student'), applyToJob);
router.get('/job/:jobId', requireRole('recruiter'), getJobApplications);
router.patch('/:id/status', requireRole('recruiter'), updateApplicationStatus);

export default router;