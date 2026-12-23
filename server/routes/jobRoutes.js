import express from 'express';
import { closeJob,createJob, getJobs ,getMyJobs} from '../controllers/jobController.js';
import { protect } from '../middleware/auth.js';
import requireRole from '../middleware/requireRole.js';


const router = express.Router();

router.use(protect);

router.get('/', getJobs);
router.get('/mine', requireRole('recruiter'), getMyJobs);
router.post('/', requireRole('recruiter'), createJob);
router.patch('/:id/close', requireRole('recruiter'), closeJob);

export default router;