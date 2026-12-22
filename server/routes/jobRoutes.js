import express from 'express';
import { createJob, getJobs ,getMyJobs} from '../controllers/jobController.js';
import { protect } from '../middleware/auth.js';
import requireRole from '../middleware/requireRole.js';

const router = express.Router();

router.use(protect);

router.get('/', getJobs);
router.get('/mine', requireRole('recruiter'), getMyJobs);
router.post('/', requireRole('recruiter'), createJob);

export default router;