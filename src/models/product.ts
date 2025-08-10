import { DataTypes, InferAttributes, InferCreationAttributes, Model, Sequelize } from 'sequelize';

export class Product extends Model<InferAttributes<Product>, InferCreationAttributes<Product>> {
  declare id: number;
  declare sellerId: number;
  declare name: string;
  declare description: string | null;
  declare price: number;
  declare quantity: number;
  declare media: object | null;
  declare locationId: number | null;
  declare postedDate: Date;
  declare category: string | null;
  declare status: 'active' | 'sold_out' | 'hidden';
  declare availableDay:
    | 'Sunday'
    | 'Monday'
    | 'Tuesday'
    | 'Wednesday'
    | 'Thursday'
    | 'Friday'
    | 'Saturday'
    | null;
}

export function initProductModel(sequelize: Sequelize) {
  Product.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      sellerId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
      name: { type: DataTypes.STRING(200), allowNull: false },
      description: { type: DataTypes.TEXT, allowNull: true },
      price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
      quantity: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
      media: { type: DataTypes.JSON, allowNull: true },
      locationId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: true },
      postedDate: { type: DataTypes.DATE, allowNull: false },
      category: { type: DataTypes.STRING(80), allowNull: true },
      status: { type: DataTypes.ENUM('active', 'sold_out', 'hidden'), allowNull: false, defaultValue: 'active' },
      availableDay: {
        type: DataTypes.ENUM('Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'),
        allowNull: true,
      },
    },
    { sequelize, tableName: 'products', timestamps: false }
  );
}


