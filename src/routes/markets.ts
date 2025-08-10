import { Router } from 'express';
import { listMarkets, listMarketsByDay } from '../controllers/marketsController';

const router = Router();

router.get('/', listMarkets);
router.get('/day/:day', listMarketsByDay);

export default router;


