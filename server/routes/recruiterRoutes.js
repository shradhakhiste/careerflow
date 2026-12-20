import express from 'express';
import { createProfile, getMyProfile } from '../controllers/recruiterController.js';
import { protect } from '../middleware/auth.js';
import requireRole from '../middleware/requireRole.js';

const router = express.Router();

// Only logged-in recruiters can use these routes
router.use(protect, requireRole('recruiter'));

router.post('/profile', createProfile);
router.get('/profile', getMyProfile);

export default router;