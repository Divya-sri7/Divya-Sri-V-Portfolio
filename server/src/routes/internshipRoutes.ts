import { Router } from 'express';
import {
  getAllInternships,
  createInternship,
  updateInternship,
  deleteInternship,
} from '../controllers/internshipController';
import { authenticateAdmin } from '../middleware/authMiddleware';

const router = Router();

router.get('/', getAllInternships);
router.post('/', authenticateAdmin, createInternship);
router.put('/:id', authenticateAdmin, updateInternship);
router.delete('/:id', authenticateAdmin, deleteInternship);

export default router;
