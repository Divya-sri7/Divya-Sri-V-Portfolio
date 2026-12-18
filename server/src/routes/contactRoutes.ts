import { Router } from 'express';
import {
  sendMessage,
  getAllMessages,
  updateMessageStatus,
  deleteMessage,
} from '../controllers/contactController';
import { authenticateAdmin } from '../middleware/authMiddleware';

const router = Router();

router.post('/', sendMessage);
router.get('/', authenticateAdmin, getAllMessages);
router.patch('/:id/status', authenticateAdmin, updateMessageStatus);
router.delete('/:id', authenticateAdmin, deleteMessage);

export default router;
