import request from 'supertest';
import { sequelize } from '../models/index.js';
import app from '../app.js';

let productId;
let reservationId;

describe('Reservation APIs', () => {

  beforeAll(async () => {

    const product = await request(app)
      .post('/api/products')
      .send({
        name: 'Macbook',
        sku: `MAC-${Date.now()}`,
        total_quantity: 5
      });

    productId = product.body.data.id;

  });

  test('Create Reservation', async () => {

    const response = await request(app)
      .post('/api/reservations')
      .set('Idempotency-Key', `KEY-${Date.now()}`)
      .send({
        product_id: productId,
        quantity: 2
      });

    reservationId = response.body.data.id;

    expect(response.statusCode).toBe(201);

    expect(response.body.success).toBe(true);

  });

  test('Get Reservation', async () => {

    const response = await request(app)
      .get(`/api/reservations/${reservationId}`);

    expect(response.statusCode).toBe(200);

  });

  test('Confirm Reservation', async () => {

    const response = await request(app)
      .post(
        `/api/reservations/${reservationId}/confirm`
      );

    expect(response.statusCode).toBe(200);

    expect(response.body.data.status)
      .toBe('CONFIRMED');

  });

});

afterAll(async () => {
  await sequelize.close();
});