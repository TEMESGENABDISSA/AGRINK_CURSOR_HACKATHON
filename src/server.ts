import 'dotenv/config';
import express, { Request, Response } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { initializeDatabase, sequelize, Chat } from './models';
import { seedDefaultMarkets } from './seed/markets';
import router from './routes';
import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import jwt from 'jsonwebtoken';
import path from 'path';

const app = express();

app.use(cors());
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

app.get('/', (_req: Request, res: Response) => {
  res.json({ status: 'ok', name: 'AGRINK API', version: '0.1.0' });
});

app.use(router);

const port = Number(process.env.PORT || 4000);

async function start() {
  await initializeDatabase();
  await seedDefaultMarkets();
  const httpServer = http.createServer(app);
  const io = new SocketIOServer(httpServer, { cors: { origin: '*' } });
  app.set('io', io);

  const jwtSecret = process.env.JWT_SECRET || 'change_me';

  io.use((socket, next) => {
    const token = socket.handshake.auth?.token as string | undefined;
    if (!token) return next(new Error('unauthorized'));
    try {
      const payload = jwt.verify(token, jwtSecret) as any;
      (socket as any).user = payload;
      socket.join(`user:${payload.id}`);
      return next();
    } catch {
      return next(new Error('unauthorized'));
    }
  });

  io.on('connection', (socket) => {
    socket.on('chat:send', async (msg: { receiverId: number; message: string }) => {
      if (!msg?.receiverId || !msg?.message) return;
      const sender = (socket as any).user;
      try {
        await Chat.create({ senderId: sender.id, receiverId: msg.receiverId, message: msg.message, timestamp: new Date(), attachmentUrl: null });
      } catch {}
      const payload = { from: sender.id, text: msg.message, ts: Date.now() };
      io.to(`user:${msg.receiverId}`).emit('chat:message', payload);
      io.to(`user:${msg.receiverId}`).emit('chat:notify', { from: sender.id });
      io.to(`user:${sender.id}`).emit('chat:message', payload);
    });
  });

  httpServer.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`AGRINK API listening on http://localhost:${port}`);
  });
}

start().catch((error) => {
  // eslint-disable-next-line no-console
  console.error('Failed to start server:', error);
  sequelize.close();
});


