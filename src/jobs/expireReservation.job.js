import cron from 'node-cron';

import {
  expireReservationsService
} from '../services/reservation.service.js';

const expireReservationJob = () => {

  cron.schedule('* * * * *', async () => {

    try {

      console.log('Running reservation expiry job...');

      await expireReservationsService();

      console.log('Expired reservations processed');

    } catch (error) {

      console.log(
        'Reservation expiry job failed',
        error.message
      );

    }

  });

};

export default expireReservationJob;