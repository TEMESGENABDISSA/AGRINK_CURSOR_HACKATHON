import { Router } from 'express';
import { createProduct, getProductById, listProducts, searchProducts, trendingProducts, listCategories, listMyProducts, updateProduct, deleteProduct } from '../controllers/productsController';
import { upload } from '../middleware/upload';
import { requireAuth, requireRole } from '../middleware/auth';

const router = Router();

router.get('/', listProducts);
router.get('/search', searchProducts);
router.get('/trending', trendingProducts);
router.get('/categories', listCategories);
router.get('/mine', requireAuth, requireRole(['seller', 'admin']), listMyProducts);
router.get('/:id', getProductById);
router.post('/', requireAuth, requireRole(['seller', 'admin']), upload.array('media', 10), createProduct);
router.post('/:id', requireAuth, requireRole(['seller', 'admin']), upload.array('media', 10), updateProduct);
router.delete('/:id', requireAuth, requireRole(['seller', 'admin']), deleteProduct);

export default router;


