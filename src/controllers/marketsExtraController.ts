import { Request, Response } from 'express';
import { Location, MarketPrice, MarketRequest } from '../models';
import { AuthenticatedRequest } from '../middleware/auth';

export async function requestNewMarket(req: AuthenticatedRequest, res: Response) {
  if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
  const { marketName, latitude, longitude } = req.body as { marketName: string; latitude?: number; longitude?: number };
  if (!marketName) return res.status(400).json({ message: 'marketName required' });
  const reqRow = await MarketRequest.create({ requesterId: req.user.id, marketName, latitude: latitude ?? null, longitude: longitude ?? null });
  return res.status(201).json(reqRow);
}

export async function approveMarket(req: AuthenticatedRequest, res: Response) {
  if (!req.user || req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
  const { id } = req.params;
  const reqRow = await MarketRequest.findByPk(id);
  if (!reqRow) return res.status(404).json({ message: 'Not found' });
  reqRow.status = 'approved';
  await reqRow.save();
  const loc = await Location.create({ marketName: reqRow.marketName, latitude: reqRow.latitude as any, longitude: reqRow.longitude as any });
  return res.json({ approved: true, location: loc });
}

export async function listMarketPrices(req: Request, res: Response) {
  const { locationId, commodity } = req.query as { locationId?: string; commodity?: string };
  const where: any = {};
  if (locationId) where.locationId = Number(locationId);
  if (commodity) where.commodity = commodity;
  const rows = await MarketPrice.findAll({ where, order: [['recordedAt', 'DESC']], limit: 100 });
  return res.json(rows);
}


