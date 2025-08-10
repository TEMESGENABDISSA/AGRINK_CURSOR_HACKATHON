import { Router } from 'express';
import { createOffer, respondOffer } from '../controllers/negotiationsController';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.post('/', requireAuth, createOffer);
router.post('/:id/respond', requireAuth, respondOffer);

export default router;


