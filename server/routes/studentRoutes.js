import express from 'express';
import { createProfile, getMyProfile,updateProfile } from '../controllers/studentController.js';
import { protect } from '../middleware/auth.js';
import requireRole from '../middleware/requireRole.js';

const router = express.Router();

// Only logged-in students can use these routes
router.use(protect, requireRole('student'));

router.post('/profile', createProfile);
router.get('/profile', getMyProfile);
router.put('/profile', updateProfile);

export default router;