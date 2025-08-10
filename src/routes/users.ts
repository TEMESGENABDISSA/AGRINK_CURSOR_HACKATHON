import { Router } from 'express';
import { searchUsers, getUserById } from '../controllers/usersController';

const router = Router();

router.get('/search', searchUsers);
router.get('/:id', getUserById);

export default router;


