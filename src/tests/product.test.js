import request from 'supertest';
import { sequelize } from '../models/index.js';
import app from '../app.js';

describe('Product APIs', () => {

  test('Create Product', async () => {

    const response = await request(app)
      .post('/api/products')
      .send({
        name: 'iPhone 15',
        sku: `SKU-${Date.now()}`,
        total_quantity: 10
      });

    expect(response.statusCode).toBe(201);

    expect(response.body.success).toBe(true);

  });

  test('Get Products', async () => {

    const response = await request(app)
      .get('/api/products');

    expect(response.statusCode).toBe(200);

    expect(response.body.success).toBe(true);

  });

});

afterAll(async () => {
  await sequelize.close();
});