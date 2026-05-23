import request from 'supertest';
import { sequelize } from '../models/index.js';
import app from '../app.js';

describe('Concurrency Test', () => {

  test('Only one reservation should succeed', async () => {

    const product = await request(app)
      .post('/api/products')
      .send({
        name: 'PlayStation',
        sku: `PS-${Date.now()}`,
        total_quantity: 1
      });

    const productId = product.body.data.id;

    const requests = [];

    for (let i = 0; i < 10; i++) {

      requests.push(
        request(app)
          .post('/api/reservations')
          .set(
            'Idempotency-Key',
            `CON-${i}-${Date.now()}`
          )
          .send({
            product_id: productId,
            quantity: 1
          })
      );

    }

    const responses = await Promise.all(requests);

    const successCount = responses.filter(
      (r) => r.body.success === true
    ).length;

    expect(successCount).toBe(1);

  });

});

afterAll(async () => {
  await sequelize.close();
});