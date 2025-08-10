import { DataTypes, InferAttributes, InferCreationAttributes, Model, Sequelize } from 'sequelize';

export class Preorder extends Model<InferAttributes<Preorder>, InferCreationAttributes<Preorder>> {
  declare id: number;
  declare buyerId: number;
  declare farmerCropId: number;
  declare quantity: number;
  declare status: 'requested' | 'approved' | 'rejected' | 'fulfilled';
}

export function initPreorderModel(sequelize: Sequelize) {
  Preorder.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      buyerId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
      farmerCropId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
      quantity: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
      status: { type: DataTypes.ENUM('requested', 'approved', 'rejected', 'fulfilled'), allowNull: false, defaultValue: 'requested' },
    },
    { sequelize, tableName: 'preorders', timestamps: false }
  );
}


