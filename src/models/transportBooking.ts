import { DataTypes, InferAttributes, InferCreationAttributes, Model, Sequelize } from 'sequelize';

export class TransportBooking extends Model<InferAttributes<TransportBooking>, InferCreationAttributes<TransportBooking>> {
  declare id: number;
  declare orderId: number;
  declare providerId: number;
  declare status: 'requested' | 'assigned' | 'in_transit' | 'delivered' | 'cancelled';
  declare trackingCode: string | null;
}

export function initTransportBookingModel(sequelize: Sequelize) {
  TransportBooking.init(
    {
      id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
      orderId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
      providerId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
      status: { type: DataTypes.ENUM('requested','assigned','in_transit','delivered','cancelled'), allowNull: false, defaultValue: 'requested' },
      trackingCode: { type: DataTypes.STRING(120), allowNull: true },
    },
    { sequelize, tableName: 'transport_bookings', timestamps: false }
  );
}


