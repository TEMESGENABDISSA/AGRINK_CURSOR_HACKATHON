import { Location, MarketDay } from '../models';

type MarketSeed = { name: string; days?: Array<'Sunday'|'Monday'|'Tuesday'|'Wednesday'|'Thursday'|'Friday'|'Saturday'> };

const defaultMarkets: MarketSeed[] = [
  { name: 'Sheromeda', days: ['Sunday'] },
  { name: '6 Kilo', days: ['Saturday', 'Sunday'] },
  { name: 'Waliso', days: ['Sunday'] },
  { name: 'Hawasa', days: ['Thursday', 'Tuesday'] },
  { name: 'Jimma', days: ['Thursday', 'Tuesday'] },
  { name: 'Autobestera', days: ['Thursday', 'Tuesday'] },
  { name: 'Merkato', days: ['Thursday', 'Tuesday'] },
];

export async function seedDefaultMarkets(): Promise<void> {
  for (const market of defaultMarkets) {
    let loc = await Location.findOne({ where: { marketName: market.name } });
    if (!loc) {
      loc = await Location.create({ marketName: market.name, latitude: null as any, longitude: null as any });
    }
    if (market.days && market.days.length > 0) {
      for (const day of market.days) {
        const exists = await MarketDay.findOne({ where: { locationId: loc.id, dayOfWeek: day } });
        if (!exists) {
          await MarketDay.create({ locationId: loc.id, dayOfWeek: day });
        }
      }
    }
  }
}


