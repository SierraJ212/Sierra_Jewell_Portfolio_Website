
import express from 'express';
import {
  getAllServices,
  getServiceById,
  addService,
  updateService,
  deleteService,
} from '../controllers/serviceController.js';

import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getAllServices);
router.get('/:id', getServiceById);

// Protected routes
router.post('/', requireAuth, addService);
router.put('/:id', requireAuth, updateService);
router.delete('/:id', requireAuth, deleteService);

export default router;
