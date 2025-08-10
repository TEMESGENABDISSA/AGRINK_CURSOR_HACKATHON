import { Request, Response } from 'express';
import { Op } from 'sequelize';
import { Chat, User } from '../models';
import { AuthenticatedRequest } from '../middleware/auth';

export async function sendMessage(req: AuthenticatedRequest, res: Response) {
  if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
  const { toName, receiverId, message, attachmentUrl } = req.body as { toName?: string; receiverId?: number; message: string; attachmentUrl?: string };
  let targetId = receiverId;
  if (!targetId && toName) {
    const u = await User.findOne({ where: { name: toName } });
    if (u) targetId = u.id as any;
  }
  if (!targetId || !message) return res.status(400).json({ message: 'receiver (by id or name) and message required' });
  const chat = await Chat.create({ senderId: req.user.id, receiverId: targetId, message, timestamp: new Date(), attachmentUrl: attachmentUrl ?? null });
  try {
    const io = (req.app as any).get('io');
    if (io) {
      const payload = { from: req.user.id, text: message, ts: Date.now() };
      io.to(`user:${targetId}`).emit('chat:message', payload);
      io.to(`user:${targetId}`).emit('chat:notify', { from: req.user.id });
    }
  } catch {}
  return res.status(201).json(chat);
}

export async function getChatHistory(req: AuthenticatedRequest, res: Response) {
  if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
  const { userId, name } = req.params as any;
  let otherId = userId ? Number(userId) : undefined;
  if (!otherId && name) {
    const u = await User.findOne({ where: { name } });
    if (u) otherId = u.id as any;
  }
  if (!otherId) return res.status(400).json({ message: 'user id or name required' });
  const chats = await Chat.findAll({
    where: {
      [Op.or]: [
        { senderId: req.user.id, receiverId: otherId },
        { senderId: otherId, receiverId: req.user.id },
      ],
    },
    order: [['timestamp', 'ASC']],
  });
  return res.json(chats);
}

export async function listConversations(req: AuthenticatedRequest, res: Response) {
  if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
  // Find unique counterpart user IDs with last message timestamp and unread count
  const rows = await Chat.findAll({
    attributes: ['senderId', 'receiverId', [Op.col('timestamp'), 'timestamp'], 'isRead'],
    where: {
      [Op.or]: [{ senderId: req.user.id }, { receiverId: req.user.id }],
    },
    order: [['timestamp', 'DESC']],
    raw: true,
  });
  const map = new Map<number, { userId: number; lastTs: number; unread: number }>();
  for (const r of rows as any[]) {
    const otherId = r.senderId === req.user.id ? r.receiverId : r.senderId;
    const item = map.get(otherId) || { userId: otherId, lastTs: 0, unread: 0 };
    item.lastTs = Math.max(item.lastTs, new Date(r.timestamp).getTime());
    if (!r.isRead && r.receiverId === req.user.id) item.unread += 1;
    map.set(otherId, item);
  }
  const arr = Array.from(map.values()).sort((a, b) => b.lastTs - a.lastTs);
  const ids = arr.map((x) => x.userId);
  const users = await User.findAll({ where: { id: ids } as any, attributes: ['id', 'name'] });
  const idToName = new Map<number, string>();
  for (const u of users) idToName.set((u as any).id, (u as any).name);
  return res.json(arr.map((x) => ({ ...x, name: idToName.get(x.userId) || `User ${x.userId}` })));
}

export async function markConversationRead(req: AuthenticatedRequest, res: Response) {
  if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
  const { userId } = req.params as any;
  const otherId = Number(userId);
  if (!otherId) return res.status(400).json({ message: 'user id required' });
  await Chat.update({ isRead: true }, { where: { receiverId: req.user.id, senderId: otherId } });
  return res.json({ ok: true });
}


