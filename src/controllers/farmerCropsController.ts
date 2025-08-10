import { Request, Response } from 'express';
import { FarmerCrop } from '../models';
import { AuthenticatedRequest } from '../middleware/auth';

export async function listFarmerCrops(req: Request, res: Response) {
  const crops = await FarmerCrop.findAll({ order: [['expectedHarvestDate', 'ASC']] });
  return res.json(crops);
}

export async function myFarmerCrops(req: AuthenticatedRequest, res: Response) {
  if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
  const crops = await FarmerCrop.findAll({ where: { farmerId: req.user.id } });
  return res.json(crops);
}

export async function createFarmerCrop(req: AuthenticatedRequest, res: Response) {
  if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
  const { cropName, expectedHarvestDate, quantityAvailable } = req.body as { cropName: string; expectedHarvestDate?: string; quantityAvailable?: number };
  if (!cropName) return res.status(400).json({ message: 'cropName required' });
  const crop = await FarmerCrop.create({
    farmerId: req.user.id,
    cropName,
    expectedHarvestDate: expectedHarvestDate ? new Date(expectedHarvestDate) : null,
    quantityAvailable: quantityAvailable ?? null,
  });
  return res.status(201).json(crop);
}


