import { Router } from 'express';
import { uploadResume, uploadImage } from '../controllers/uploadController';
import { authenticateAdmin } from '../middleware/authMiddleware';
import { upload } from '../middleware/uploadMiddleware';

const router = Router();

router.post('/resume', authenticateAdmin, upload.single('resume'), uploadResume);
router.post('/image', authenticateAdmin, upload.single('image'), uploadImage);

export default router;
