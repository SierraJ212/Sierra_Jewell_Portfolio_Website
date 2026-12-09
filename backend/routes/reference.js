
import express from 'express';
import {
  getAllReferences,
  getReferenceById,
  addReference,
  updateReference,
  deleteReference,
} from '../controllers/referenceController.js';

import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getAllReferences);
router.get('/:id', getReferenceById);

// Protected routes
router.post('/', requireAuth, addReference);
router.put('/:id', requireAuth, updateReference);
router.delete('/:id', requireAuth, deleteReference);

export default router;
