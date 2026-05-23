import express from 'express';

import productRoutes from './product.routes.js';
import reservationRoutes from './reservation.routes.js';

const router = express.Router();

router.use('/products', productRoutes);
router.use('/reservations', reservationRoutes);

export default router;