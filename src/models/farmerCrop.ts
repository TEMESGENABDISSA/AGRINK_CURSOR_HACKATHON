import { DataTypes, InferAttributes, InferCreationAttributes, Model, Sequelize } from 'sequelize';

export class FarmerCrop extends Model<InferAttributes<FarmerCrop>, InferCreationAttributes<FarmerCrop>> {
  declare id: number;
  declare farmerId: number;
  declare cropName: string;
  declare expectedHarvestDate: Date | null;
  declare quantityAvailable: number | null;
}

export function initFarmerCropModel(sequelize: Sequelize) {
  FarmerCrop.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      farmerId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
      cropName: { type: DataTypes.STRING(120), allowNull: false },
      expectedHarvestDate: { type: DataTypes.DATE, allowNull: true },
      quantityAvailable: { type: DataTypes.INTEGER.UNSIGNED, allowNull: true },
    },
    { sequelize, tableName: 'farmer_crops', timestamps: false }
  );
}


