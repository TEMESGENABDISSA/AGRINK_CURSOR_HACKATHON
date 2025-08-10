import { DataTypes, InferAttributes, InferCreationAttributes, Model, Sequelize } from 'sequelize';

export class Chat extends Model<InferAttributes<Chat>, InferCreationAttributes<Chat>> {
  declare id: number;
  declare senderId: number;
  declare receiverId: number;
  declare message: string;
  declare timestamp: Date;
  declare attachmentUrl: string | null;
  declare isRead: boolean;
}

export function initChatModel(sequelize: Sequelize) {
  Chat.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      senderId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
      receiverId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
      message: { type: DataTypes.TEXT, allowNull: false },
      timestamp: { type: DataTypes.DATE, allowNull: false },
      attachmentUrl: { type: DataTypes.STRING(500), allowNull: true },
      isRead: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
    },
    { sequelize, tableName: 'chats', timestamps: false }
  );
}


