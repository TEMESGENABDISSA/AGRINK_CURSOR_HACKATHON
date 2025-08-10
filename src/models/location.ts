import { DataTypes, InferAttributes, InferCreationAttributes, Model, Sequelize } from 'sequelize';

export class Location extends Model<InferAttributes<Location>, InferCreationAttributes<Location>> {
  declare id: number;
  declare marketName: string;
  declare latitude: number | null;
  declare longitude: number | null;
}

export function initLocationModel(sequelize: Sequelize) {
  Location.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      marketName: { type: DataTypes.STRING(200), allowNull: false },
      latitude: { type: DataTypes.DECIMAL(10, 7), allowNull: true },
      longitude: { type: DataTypes.DECIMAL(10, 7), allowNull: true },
    },
    { sequelize, tableName: 'locations', timestamps: false }
  );
}


