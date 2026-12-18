import { Router } from 'express';
import {
  getAllAchievements,
  createAchievement,
  updateAchievement,
  deleteAchievement,
} from '../controllers/achievementController';
import { authenticateAdmin } from '../middleware/authMiddleware';

const router = Router();

router.get('/', getAllAchievements);
router.post('/', authenticateAdmin, createAchievement);
router.put('/:id', authenticateAdmin, updateAchievement);
router.delete('/:id', authenticateAdmin, deleteAchievement);

export default router;
