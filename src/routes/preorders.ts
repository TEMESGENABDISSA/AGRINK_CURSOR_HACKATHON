import { Router } from 'express';
import { createPreorder, listMyPreorders, reviewPreorder } from '../controllers/preordersController';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.post('/', requireAuth, createPreorder);
router.get('/mine', requireAuth, listMyPreorders);
router.post('/:id/review', requireAuth, reviewPreorder);

export default router;


