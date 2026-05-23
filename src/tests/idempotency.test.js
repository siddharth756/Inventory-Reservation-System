import request from 'supertest';
import { sequelize } from '../models/index.js';
import app from '../app.js';

describe('Idempotency Test', () => {

  test('Same key should return same reservation', async () => {

    const product = await request(app)
      .post('/api/products')
      .send({
        name: 'Keyboard',
        sku: `KEY-${Date.now()}`,
        total_quantity: 5
      });

    const productId = product.body.data.id;

    const key = 'same-key';

    const first = await request(app)
      .post('/api/reservations')
      .set('Idempotency-Key', key)
      .send({
        product_id: productId,
        quantity: 1
      });

    const second = await request(app)
      .post('/api/reservations')
      .set('Idempotency-Key', key)
      .send({
        product_id: productId,
        quantity: 1
      });

    expect(first.body.data.id)
      .toBe(second.body.data.id);

  });

  test('Different body with same key should fail', async () => {

    const product = await request(app)
      .post('/api/products')
      .send({
        name: 'Mouse',
        sku: `MOUSE-${Date.now()}`,
        total_quantity: 5
      });

    const productId = product.body.data.id;

    const key = 'conflict-key';

    await request(app)
      .post('/api/reservations')
      .set('Idempotency-Key', key)
      .send({
        product_id: productId,
        quantity: 1
      });

    const response = await request(app)
      .post('/api/reservations')
      .set('Idempotency-Key', key)
      .send({
        product_id: productId,
        quantity: 2
      });

    expect(response.body.success).toBe(false);

  });

});

afterAll(async () => {
  await sequelize.close();
});