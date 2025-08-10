import { Request, Response } from 'express';
import { FarmerCrop, Preorder, User } from '../models';
import { AuthenticatedRequest } from '../middleware/auth';

export async function createPreorder(req: AuthenticatedRequest, res: Response) {
  if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
  const { farmerCropId, quantity } = req.body as { farmerCropId: number; quantity: number };
  const crop = await FarmerCrop.findByPk(farmerCropId);
  if (!crop) return res.status(404).json({ message: 'Crop not found' });
  const preorder = await Preorder.create({ buyerId: req.user.id, farmerCropId, quantity, status: 'requested' });
  return res.status(201).json(preorder);
}

export async function listMyPreorders(req: AuthenticatedRequest, res: Response) {
  if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
  const preorders = await Preorder.findAll({ where: { buyerId: req.user.id }, include: [{ model: FarmerCrop, as: 'crop' }] });
  return res.json(preorders);
}

export async function reviewPreorder(req: AuthenticatedRequest, res: Response) {
  if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
  const { id } = req.params;
  const { action } = req.body as { action: 'approve' | 'reject' };
  const preorder = await Preorder.findByPk(id, { include: [{ model: FarmerCrop, as: 'crop' }] });
  if (!preorder) return res.status(404).json({ message: 'Not found' });
  // Only the farmer who owns the crop can approve/reject
  if (!preorder.crop || preorder.crop.farmerId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
  preorder.status = action === 'approve' ? 'approved' : 'rejected';
  await preorder.save();
  return res.json(preorder);
}


