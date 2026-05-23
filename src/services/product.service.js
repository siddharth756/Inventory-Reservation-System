import { Product } from '../models/index.js';

export const createProductService = async (data) => {
  const product = await Product.create({
    ...data,
    available_quantity: data.total_quantity
  });

  return product;
};

export const getProductsService = async () => {
  return await Product.findAll();
};

export const getProductByIdService = async (id) => {
  return await Product.findByPk(id);
};