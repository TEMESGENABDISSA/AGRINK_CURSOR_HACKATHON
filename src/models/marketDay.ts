import { DataTypes, InferAttributes, InferCreationAttributes, Model, Sequelize } from 'sequelize';

export class MarketDay extends Model<InferAttributes<MarketDay>, InferCreationAttributes<MarketDay>> {
  declare id: number;
  declare locationId: number;
  declare dayOfWeek: 'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday';
}

export function initMarketDayModel(sequelize: Sequelize) {
  MarketDay.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      locationId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
      dayOfWeek: {
        type: DataTypes.ENUM('Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'),
        allowNull: false,
      },
    },
    { sequelize, tableName: 'market_days', timestamps: false }
  );
}


