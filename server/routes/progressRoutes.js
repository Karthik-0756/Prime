import express from 'express';
import {
  getProgressList,
  upsertProgress,
  removeProgress,
} from '../controllers/progressController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);
router.get('/', getProgressList);
router.post('/', upsertProgress);
router.delete('/:movieId', removeProgress);

export default router;
