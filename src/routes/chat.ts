import { Router } from 'express';
import { getChatHistory, sendMessage, listConversations, markConversationRead } from '../controllers/chatController';
import { upload } from '../middleware/upload';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.post('/send', requireAuth, upload.single('attachment'), (req, res, next) => {
  if ((req as any).file) (req as any).body.attachmentUrl = `/uploads/${(req as any).file.filename}`;
  next();
}, sendMessage);
router.get('/history/:userId', requireAuth, getChatHistory);
router.get('/history-by-name/:name', requireAuth, getChatHistory);
router.get('/conversations', requireAuth, listConversations);
router.post('/conversations/:userId/read', requireAuth, markConversationRead);

export default router;


