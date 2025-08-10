import { Request, Response } from 'express';
import { Location, MarketDay } from '../models';

export async function listMarkets(_req: Request, res: Response) {
  const markets = await Location.findAll({ include: [{ model: MarketDay, as: 'marketDays' }] });
  return res.json(markets);
}

export async function listMarketsByDay(req: Request, res: Response) {
  const { day } = req.params;
  const markets = await Location.findAll({
    include: [{ model: MarketDay, as: 'marketDays', where: { dayOfWeek: day } }],
  });
  return res.json(markets);
}


