import { DataTypes, InferAttributes, InferCreationAttributes, Model, Sequelize } from 'sequelize';

export class User extends Model<InferAttributes<User>, InferCreationAttributes<User>> {
  declare id: number;
  declare name: string;
  declare email: string;
  declare passwordHash: string;
  declare role: 'buyer' | 'seller' | 'admin' | 'cooperative' | 'transport';
  declare profilePicture: string | null;
  declare phone: string | null;
  declare isVerified: boolean;
}

export function initUserModel(sequelize: Sequelize) {
  User.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      name: { type: DataTypes.STRING(120), allowNull: false },
      email: { type: DataTypes.STRING(160), allowNull: false, unique: true },
      passwordHash: { type: DataTypes.STRING(120), allowNull: false },
      role: { type: DataTypes.ENUM('buyer', 'seller', 'admin', 'cooperative', 'transport'), allowNull: false, defaultValue: 'buyer' },
      profilePicture: { type: DataTypes.STRING(500), allowNull: true },
      phone: { type: DataTypes.STRING(40), allowNull: true },
      isVerified: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
    },
    { sequelize, tableName: 'users', timestamps: false }
  );
}


