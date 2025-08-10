import { Router } from 'express';
import { approveMarket, listMarketPrices, requestNewMarket } from '../controllers/marketsExtraController';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.post('/request', requireAuth, requestNewMarket);
router.post('/request/:id/approve', requireAuth, approveMarket);
router.get('/prices', listMarketPrices);

export default router;


