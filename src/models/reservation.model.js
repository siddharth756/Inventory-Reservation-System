import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';
import Product from './product.model.js';

const Reservation = sequelize.define('Reservation', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM(
      'PENDING',
      'CONFIRMED',
      'RELEASED',
      'EXPIRED'
    ),
    defaultValue: 'PENDING'
  },
  expires_at: {
    type: DataTypes.DATE,
    allowNull: false
  }
}, {
  tableName: 'reservations',
  timestamps: true
});

Product.hasMany(Reservation, {
  foreignKey: 'product_id'
});

Reservation.belongsTo(Product, {
  foreignKey: 'product_id'
});

export default Reservation;