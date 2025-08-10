import { DataTypes, InferAttributes, InferCreationAttributes, Model, Sequelize } from 'sequelize';

export class MarketRequest extends Model<InferAttributes<MarketRequest>, InferCreationAttributes<MarketRequest>> {
  declare id: number;
  declare requesterId: number;
  declare marketName: string;
  declare latitude: number | null;
  declare longitude: number | null;
  declare status: 'pending' | 'approved' | 'rejected';
}

export function initMarketRequestModel(sequelize: Sequelize) {
  MarketRequest.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      requesterId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
      marketName: { type: DataTypes.STRING(200), allowNull: false },
      latitude: { type: DataTypes.DECIMAL(10,7), allowNull: true },
      longitude: { type: DataTypes.DECIMAL(10,7), allowNull: true },
      status: { type: DataTypes.ENUM('pending','approved','rejected'), allowNull: false, defaultValue: 'pending' },
    },
    { sequelize, tableName: 'market_requests', timestamps: false }
  );
}


