import { Router } from 'express';
import { login, register, logout } from '../controllers/authController';
import { upload } from '../middleware/upload';

const router = Router();

router.post('/register', upload.single('avatar'), register);
router.post('/login', login);
router.post('/logout', logout);

export default router;


