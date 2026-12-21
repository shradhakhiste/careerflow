import express from 'express';
import { scheduleInterview, getMyInterviews } from '../controllers/interviewController.js';
import { protect } from '../middleware/auth.js';
import requireRole from '../middleware/requireRole.js';

const router = express.Router();

router.use(protect);

router.post('/', requireRole('recruiter'), scheduleInterview);
router.get('/my', requireRole('student'), getMyInterviews);

export default router;