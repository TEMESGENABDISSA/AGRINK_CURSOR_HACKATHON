import { Router } from 'express';
import authRoutes from './auth';
import productRoutes from './products';
import marketRoutes from './markets';
import orderRoutes from './orders';
import chatRoutes from './chat';
import paymentRoutes from './payments';
import farmerCropsRoutes from './farmerCrops';
import preordersRoutes from './preorders';
import marketsExtraRoutes from './marketsExtra';
import transportRoutes from './transport';
import negotiationsRoutes from './negotiations';
import usersRoutes from './users';

const router = Router();

router.use('/auth', authRoutes);
router.use('/products', productRoutes);
router.use('/markets', marketRoutes);
router.use('/orders', orderRoutes);
router.use('/chat', chatRoutes);
router.use('/payments', paymentRoutes);
router.use('/farmer-crops', farmerCropsRoutes);
router.use('/preorders', preordersRoutes);
router.use('/markets-extra', marketsExtraRoutes);
router.use('/transport', transportRoutes);
router.use('/negotiations', negotiationsRoutes);
router.use('/users', usersRoutes);

export default router;


