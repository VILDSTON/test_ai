import { Router } from 'express';
import {
  createResource,
  deleteResource,
  getResourceById,
  getResources,
  updateResource
} from '../controllers/resourceController.js';
import protect from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', getResources);
router.get('/:id', getResourceById);
router.post('/', protect, createResource);
router.put('/:id', protect, updateResource);
router.delete('/:id', protect, deleteResource);

export default router;
