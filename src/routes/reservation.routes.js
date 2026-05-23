import express from 'express';

import {
  createReservation,
  getReservationById,
  confirmReservation,
  releaseReservation,
  expireReservations
} from '../controllers/reservation.controller.js';

const router = express.Router();

router.post('/', createReservation);

router.get('/:id', getReservationById);

router.post('/:id/confirm', confirmReservation);

router.post('/:id/release', releaseReservation);

router.post('/expire', expireReservations);

export default router;