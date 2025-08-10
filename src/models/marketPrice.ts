import { DataTypes, InferAttributes, InferCreationAttributes, Model, Sequelize } from 'sequelize';

export class MarketPrice extends Model<InferAttributes<MarketPrice>, InferCreationAttributes<MarketPrice>> {
  declare id: number;
  declare locationId: number;
  declare commodity: string;
  declare price: number;
  declare recordedAt: Date;
}

export function initMarketPriceModel(sequelize: Sequelize) {
  MarketPrice.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      locationId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
      commodity: { type: DataTypes.STRING(120), allowNull: false },
      price: { type: DataTypes.DECIMAL(10,2), allowNull: false },
      recordedAt: { type: DataTypes.DATE, allowNull: false },
    },
    { sequelize, tableName: 'market_prices', timestamps: false }
  );
}


