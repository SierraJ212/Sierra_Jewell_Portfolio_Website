
import express from 'express';
import {
  getAllUsers,
  getUserById,
  addUser,
  updateUser,
  deleteUser,
  signIn,
} from '../controllers/userController.js';

import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getAllUsers);
router.get('/:id', getUserById);
router.post('/', addUser);
router.post('/signin', signIn);

// Protected routes
router.put('/:id', requireAuth, updateUser);
router.delete('/:id', requireAuth, deleteUser);

export default router;
