import { Router } from 'express';
import { initPayment, paymentWebhook } from '../controllers/paymentsController';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.post('/init', requireAuth, initPayment);
router.post('/webhook', paymentWebhook);

export default router;


