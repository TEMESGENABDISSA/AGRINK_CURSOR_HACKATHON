import { Request, Response } from 'express';
import { Negotiation, Product } from '../models';
import { AuthenticatedRequest } from '../middleware/auth';

export async function createOffer(req: AuthenticatedRequest, res: Response) {
  if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
  const { productId, offerPrice, sellerId } = req.body as { productId: number; offerPrice: number; sellerId: number };
  const product = await Product.findByPk(productId);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  const neg = await Negotiation.create({ productId, buyerId: req.user.id, sellerId, offerPrice, status: 'open' });
  return res.status(201).json(neg);
}

export async function respondOffer(req: AuthenticatedRequest, res: Response) {
  if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
  const { id } = req.params;
  const { action } = req.body as { action: 'accept' | 'reject' };
  const neg = await Negotiation.findByPk(id);
  if (!neg) return res.status(404).json({ message: 'Not found' });
  if (neg.sellerId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
  neg.status = action === 'accept' ? 'accepted' : 'rejected';
  await neg.save();
  return res.json(neg);
}


