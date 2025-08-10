import { Request, Response } from 'express';
import { Op } from 'sequelize';
import { User } from '../models';

export async function searchUsers(req: Request, res: Response) {
  const { q } = req.query as { q?: string };
  if (!q || q.trim().length === 0) return res.json([]);
  const users = await User.findAll({
    where: {
      [Op.or]: [
        { name: { [Op.like]: `%${q}%` } },
        { email: { [Op.like]: `%${q}%` } },
      ],
    },
    attributes: ['id', 'name', 'email', 'profilePicture', 'role'],
    limit: 10,
  });
  return res.json(users);
}

export async function getUserById(req: Request, res: Response) {
  const { id } = req.params;
  const user = await User.findByPk(id, { attributes: ['id', 'name', 'email', 'profilePicture', 'role'] });
  if (!user) return res.status(404).json({ message: 'Not found' });
  return res.json(user);
}


