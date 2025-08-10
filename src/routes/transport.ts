import { Router } from 'express';
import { requestTransport, updateTransportStatus } from '../controllers/transportController';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.post('/book', requireAuth, requestTransport);
router.post('/book/:id/status', requireAuth, updateTransportStatus);

export default router;


