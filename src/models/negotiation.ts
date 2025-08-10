import { DataTypes, InferAttributes, InferCreationAttributes, Model, Sequelize } from 'sequelize';

export class Negotiation extends Model<InferAttributes<Negotiation>, InferCreationAttributes<Negotiation>> {
  declare id: number;
  declare productId: number;
  declare buyerId: number;
  declare sellerId: number;
  declare offerPrice: number;
  declare status: 'open' | 'accepted' | 'rejected' | 'expired';
}

export function initNegotiationModel(sequelize: Sequelize) {
  Negotiation.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      productId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
      buyerId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
      sellerId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
      offerPrice: { type: DataTypes.DECIMAL(10,2), allowNull: false },
      status: { type: DataTypes.ENUM('open','accepted','rejected','expired'), allowNull: false, defaultValue: 'open' },
    },
    { sequelize, tableName: 'negotiations', timestamps: false }
  );
}


