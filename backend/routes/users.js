
// routes/users.js
import express from 'express';
import {
  getAllUsers,
  getUserById,
  addUser,
  updateUser,
  deleteUser,
  signIn,
} from '../controllers/userController.js';

const router = express.Router();

router.get('/', getAllUsers);
router.get('/:id', getUserById);
router.post('/', addUser);
router.post('/signin', signIn);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

export default router;
