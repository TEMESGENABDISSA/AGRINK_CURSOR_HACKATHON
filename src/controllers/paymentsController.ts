import { Request, Response } from 'express';
import { Order, Product } from '../models';
import { initiateTelebirrPayment } from '../services/payments/telebirr';
import { initiateMPesaPayment } from '../services/payments/mpesa';

export async function initPayment(req: Request, res: Response) {
  const { orderId, provider } = req.body as { orderId: number; provider: 'telebirr' | 'mpesa' };
  const order = await Order.findByPk(orderId, { include: [{ model: Product, as: 'product' }] });
  if (!order || !order.product) return res.status(404).json({ message: 'Order not found' });
  const amount = Number(order.product.price) * order.quantity;

  const fn = provider === 'mpesa' ? initiateMPesaPayment : initiateTelebirrPayment;
  const resp = await fn({ orderId: order.id, amount, currency: 'ETB' } as any);
  return res.json(resp);
}

export async function paymentWebhook(req: Request, res: Response) {
  // TODO: verify signature from provider
  const { orderId, status } = req.body as { orderId: number; status: 'paid' | 'failed' };
  const order = await Order.findByPk(orderId);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  order.paymentStatus = status;
  await order.save();
  return res.json({ ok: true });
}


