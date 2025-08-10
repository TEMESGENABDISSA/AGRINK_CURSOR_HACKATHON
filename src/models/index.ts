import sequelize, { ensureDatabaseExists } from '../config/database';
import { initUserModel, User } from './user';
import { initLocationModel, Location } from './location';
import { initMarketDayModel, MarketDay } from './marketDay';
import { initProductModel, Product } from './product';
import { initOrderModel, Order } from './order';
import { initChatModel, Chat } from './chat';
import { initFarmerCropModel, FarmerCrop } from './farmerCrop';
import { initPreorderModel, Preorder } from './preorder';
import { initMarketRequestModel, MarketRequest } from './marketRequest';
import { initMarketPriceModel, MarketPrice } from './marketPrice';
import { initTransportBookingModel, TransportBooking } from './transportBooking';
import { initNegotiationModel, Negotiation } from './negotiation';

export { sequelize };

export async function initializeDatabase(): Promise<void> {
  await ensureDatabaseExists();
  initUserModel(sequelize);
  initLocationModel(sequelize);
  initMarketDayModel(sequelize);
  initProductModel(sequelize);
  initOrderModel(sequelize);
  initChatModel(sequelize);
  initFarmerCropModel(sequelize);
  initPreorderModel(sequelize);
  initMarketRequestModel(sequelize);
  initMarketPriceModel(sequelize);
  initTransportBookingModel(sequelize);
  initNegotiationModel(sequelize);

  // Associations
  User.hasMany(Product, { foreignKey: 'sellerId', as: 'products' });
  Product.belongsTo(User, { foreignKey: 'sellerId', as: 'seller' });

  Location.hasMany(Product, { foreignKey: 'locationId', as: 'products' });
  Product.belongsTo(Location, { foreignKey: 'locationId', as: 'location' });

  Location.hasMany(MarketDay, { foreignKey: 'locationId', as: 'marketDays' });
  MarketDay.belongsTo(Location, { foreignKey: 'locationId', as: 'location' });

  User.hasMany(Order, { foreignKey: 'buyerId', as: 'orders' });
  Order.belongsTo(User, { foreignKey: 'buyerId', as: 'buyer' });
  Order.belongsTo(Product, { foreignKey: 'productId', as: 'product' });

  Chat.belongsTo(User, { foreignKey: 'senderId', as: 'sender' });
  Chat.belongsTo(User, { foreignKey: 'receiverId', as: 'receiver' });

  // Farmer crops and preorders
  FarmerCrop.belongsTo(User, { foreignKey: 'farmerId', as: 'farmer' });
  Preorder.belongsTo(FarmerCrop, { foreignKey: 'farmerCropId', as: 'crop' });
  Preorder.belongsTo(User, { foreignKey: 'buyerId', as: 'buyer' });

  // Market prices
  MarketPrice.belongsTo(Location, { foreignKey: 'locationId', as: 'location' });

  // Transport booking
  TransportBooking.belongsTo(Order, { foreignKey: 'orderId', as: 'order' });
  TransportBooking.belongsTo(User, { foreignKey: 'providerId', as: 'provider' });

  // Negotiation
  Negotiation.belongsTo(Product, { foreignKey: 'productId', as: 'product' });
  Negotiation.belongsTo(User, { foreignKey: 'buyerId', as: 'buyer' });
  Negotiation.belongsTo(User, { foreignKey: 'sellerId', as: 'seller' });

  await sequelize.authenticate();
  await sequelize.sync({ alter: true });
}

export { User, Location, MarketDay, Product, Order, Chat };
export { FarmerCrop, Preorder, MarketRequest, MarketPrice, TransportBooking, Negotiation };


