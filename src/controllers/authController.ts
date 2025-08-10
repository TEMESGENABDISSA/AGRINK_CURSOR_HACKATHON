import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models';

const jwtSecret = process.env.JWT_SECRET || 'change_me';

export async function register(req: Request, res: Response) {
  try {
    const { name, email, password, role } = req.body as { name: string; email: string; password: string; role?: 'buyer' | 'seller' | 'admin' | 'cooperative' | 'transport' };
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'name, email, password required' });
    }
    const existing = await User.findOne({ where: { email } });
    if (existing) {
      return res.status(409).json({ message: 'Email already in use' });
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const file = (req as any).file as Express.Multer.File | undefined;
    if (!file) {
      return res.status(400).json({ message: 'Profile image is required' });
    }
    const profilePicture = `/uploads/${file.filename}`;
    const user = await User.create({ name, email, passwordHash, role: role || 'buyer', profilePicture });
    const token = jwt.sign({ id: user.id, role: user.role, email: user.email, name: user.name }, jwtSecret, { expiresIn: '7d' });
    return res.status(201).json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role, profilePicture: user.profilePicture } });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Registration error:', error);
    // Handle unique constraint just in case of race condition
    const message = (error as any)?.name === 'SequelizeUniqueConstraintError'
      ? 'Email already in use'
      : 'Registration failed';
    return res.status(message === 'Email already in use' ? 409 : 500).json({ message });
  }
}

export async function login(req: Request, res: Response) {
  try {
    const { email, password } = req.body as { email: string; password: string };
    if (!email || !password) {
      return res.status(400).json({ message: 'email and password required' });
    }
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user.id, role: user.role, email: user.email, name: user.name }, jwtSecret, { expiresIn: '7d' });
    return res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role, profilePicture: user.profilePicture } });
  } catch (error) {
    return res.status(500).json({ message: 'Login failed' });
  }
}

export async function logout(_req: Request, res: Response) {
  // For JWT stateless auth, client discards the token.
  return res.json({ message: 'Logged out' });
}


