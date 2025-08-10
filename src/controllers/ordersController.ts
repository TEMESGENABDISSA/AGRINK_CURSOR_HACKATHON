import { Request, Response } from 'express';
import { Order, Product, User } from '../models';
import { AuthenticatedRequest } from '../middleware/auth';

export async function createOrder(req: AuthenticatedRequest, res: Response) {
  try {
    if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
    const { productId, quantity } = req.body as { productId: number; quantity: number };
    if (!productId || !quantity) return res.status(400).json({ message: 'productId and quantity required' });
    const product = await Product.findByPk(productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    if (product.quantity < quantity) return res.status(400).json({ message: 'Insufficient quantity' });
    if (product.sellerId === req.user.id) {
      return res.status(400).json({ message: 'Cannot buy your own product' });
    }
    const order = await Order.create({ buyerId: req.user.id, productId, quantity, paymentStatus: 'pending' });
    product.quantity = product.quantity - quantity;
    if (product.quantity <= 0) {
      product.quantity = 0;
      (product as any).status = 'sold_out';
    }
    await product.save();
    return res.status(201).json(order);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to create order' });
  }
}

export async function getOrderById(req: Request, res: Response) {
  const { id } = req.params;
  const order = await Order.findByPk(id, { include: [
    { model: User, as: 'buyer', attributes: ['id', 'name'] },
    { model: Product, as: 'product' },
  ] });
  if (!order) return res.status(404).json({ message: 'Not found' });
  return res.json(order);
}


