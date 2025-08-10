import { Request, Response } from 'express';
import { Order, TransportBooking, User } from '../models';
import { AuthenticatedRequest } from '../middleware/auth';

export async function requestTransport(req: AuthenticatedRequest, res: Response) {
  if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
  const { orderId, providerId } = req.body as { orderId: number; providerId: number };
  const order = await Order.findByPk(orderId);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  const booking = await TransportBooking.create({ orderId, providerId, status: 'requested', trackingCode: null });
  return res.status(201).json(booking);
}

export async function updateTransportStatus(req: AuthenticatedRequest, res: Response) {
  if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
  const { id } = req.params;
  const { status, trackingCode } = req.body as { status?: string; trackingCode?: string };
  const booking = await TransportBooking.findByPk(id);
  if (!booking) return res.status(404).json({ message: 'Not found' });
  if (status) (booking as any).status = status;
  if (trackingCode !== undefined) booking.trackingCode = trackingCode;
  await booking.save();
  return res.json(booking);
}


