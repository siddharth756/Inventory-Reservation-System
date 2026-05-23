import sequelize from '../config/db.js';

import Product from './product.model.js';
import Reservation from './reservation.model.js';
import Idempotency from './idempotency.model.js';

export {
  sequelize,
  Product,
  Reservation,
  Idempotency
};