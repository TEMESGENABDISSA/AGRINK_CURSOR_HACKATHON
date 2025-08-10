import { Request, Response } from 'express';
import { Op } from 'sequelize';
import { Location, MarketDay, Product, User } from '../models';
import { AuthenticatedRequest } from '../middleware/auth';
import { sequelize } from '../models';

export async function listProducts(_req: Request, res: Response) {
  const products = await Product.findAll({
    include: [
      { model: User, as: 'seller', attributes: ['id', 'name', 'email'] },
      { model: Location, as: 'location' },
    ],
    order: [['postedDate', 'DESC']],
  });
  return res.json(products);
}

export async function getProductById(req: Request, res: Response) {
  const { id } = req.params;
  const product = await Product.findByPk(id, {
    include: [
      { model: User, as: 'seller', attributes: ['id', 'name', 'email'] },
      { model: Location, as: 'location' },
    ],
  });
  if (!product) return res.status(404).json({ message: 'Not found' });
  return res.json(product);
}

export async function createProduct(req: AuthenticatedRequest, res: Response) {
  try {
    if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
    const { name, description, price, quantity, locationId, availableDay } = req.body as any;
    if (!name || price == null || quantity == null) {
      return res.status(400).json({ message: 'name, price, quantity required' });
    }
    const files = (req as any).files as Express.Multer.File[] | undefined;
    const media = files && files.length > 0 ? files.map(f => ({ url: `/uploads/${f.filename}`, type: f.mimetype })) : null;
    const product = await Product.create({
      sellerId: req.user.id,
      name,
      description: description || '',
      price,
      quantity,
      media: media ?? null,
      locationId: locationId ?? null,
      postedDate: new Date(),
      availableDay: availableDay ?? null,
    });
    return res.status(201).json(product);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to create product' });
  }
}

export async function searchProducts(req: Request, res: Response) {
  const { q, day, marketId, category } = req.query as { q?: string; day?: string; marketId?: string; category?: string };

  const where: any = {};
  if (q) {
    where[Op.or] = [
      { name: { [Op.like]: `%${q}%` } },
      { description: { [Op.like]: `%${q}%` } },
    ];
  }

  const include: any[] = [
    { model: User, as: 'seller', attributes: ['id', 'name'] },
    { model: Location, as: 'location', include: [] },
  ];

  if (marketId) {
    where.locationId = Number(marketId);
  }

  if (day) {
    include[1].include.push({ model: MarketDay, as: 'marketDays', where: { dayOfWeek: day } });
  }
  // Category filter optional; kept for backward compatibility if category exists in data
  if (category) where.category = category;

  const products = await Product.findAll({ where, include, order: [['postedDate', 'DESC']] });
  return res.json(products);
}

export async function trendingProducts(_req: Request, res: Response) {
  const products = await Product.findAll({
    include: [
      { model: User, as: 'seller', attributes: ['id', 'name'] },
      { model: Location, as: 'location' },
    ],
    order: [['postedDate', 'DESC']],
    limit: 10,
  });
  return res.json(products);
}

export async function listCategories(_req: Request, res: Response) {
  const rows = await Product.findAll({
    attributes: [[sequelize.fn('DISTINCT', sequelize.col('category')), 'category']],
    where: { category: { [Op.not]: null } },
    raw: true,
  });
  return res.json(rows.map((r: any) => r.category).filter(Boolean));
}

export async function listMyProducts(req: AuthenticatedRequest, res: Response) {
  if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
  const products = await Product.findAll({
    where: { sellerId: req.user.id },
    include: [
      { model: Location, as: 'location' },
    ],
    order: [['postedDate', 'DESC']],
  });
  return res.json(products);
}

export async function updateProduct(req: AuthenticatedRequest, res: Response) {
  try {
    if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
    const { id } = req.params;
    const product = await Product.findByPk(id);
    if (!product) return res.status(404).json({ message: 'Not found' });
    if (req.user.role !== 'admin' && product.sellerId !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    const { name, description, price, quantity, locationId, availableDay } = req.body as any;
    const files = (req as any).files as Express.Multer.File[] | undefined;
    const media = files && files.length > 0 ? files.map(f => ({ url: `/uploads/${f.filename}`, type: f.mimetype })) : undefined;
    if (name !== undefined) (product as any).name = name;
    if (description !== undefined) (product as any).description = description;
    if (price !== undefined) (product as any).price = price;
    if (quantity !== undefined) (product as any).quantity = quantity;
    if (locationId !== undefined) (product as any).locationId = locationId;
    if (availableDay !== undefined) (product as any).availableDay = availableDay;
    if (media !== undefined) (product as any).media = media;
    await product.save();
    return res.json(product);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to update product' });
  }
}

export async function deleteProduct(req: AuthenticatedRequest, res: Response) {
  try {
    if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
    const { id } = req.params;
    const product = await Product.findByPk(id);
    if (!product) return res.status(404).json({ message: 'Not found' });
    if (req.user.role !== 'admin' && product.sellerId !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    await product.destroy();
    return res.json({ ok: true });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to delete product' });
  }
}


