import { Router } from 'express';
import { createFarmerCrop, listFarmerCrops, myFarmerCrops } from '../controllers/farmerCropsController';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.get('/', listFarmerCrops);
router.get('/mine', requireAuth, myFarmerCrops);
router.post('/', requireAuth, createFarmerCrop);

export default router;


