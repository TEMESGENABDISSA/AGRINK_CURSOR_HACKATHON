import { Router } from 'express';
import { createOrder, getOrderById } from '../controllers/ordersController';
import { requireAuth, requireRole } from '../middleware/auth';

const router = Router();

// Allow sellers to buy as well (but not their own products; enforced in controller)
router.post('/', requireAuth, requireRole(['buyer', 'seller', 'admin']), createOrder);
router.get('/:id', requireAuth, getOrderById);

export default router;


