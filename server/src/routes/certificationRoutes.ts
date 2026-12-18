import { Router } from 'express';
import {
  getAllCertifications,
  createCertification,
  updateCertification,
  deleteCertification,
} from '../controllers/certificationController';
import { authenticateAdmin } from '../middleware/authMiddleware';

const router = Router();

router.get('/', getAllCertifications);
router.post('/', authenticateAdmin, createCertification);
router.put('/:id', authenticateAdmin, updateCertification);
router.delete('/:id', authenticateAdmin, deleteCertification);

export default router;
