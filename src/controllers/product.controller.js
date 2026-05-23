import {
    createProductService,
    getProductsService,
    getProductByIdService
  } from '../services/product.service.js';
  
  export const createProduct = async (req, res) => {
    try {
  
      const product = await createProductService(req.body);
  
      res.status(201).json({
        success: true,
        data: product
      });
  
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  };
  
  export const getProducts = async (req, res) => {
    try {
  
      const products = await getProductsService();
  
      res.json({
        success: true,
        data: products
      });
  
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  };
  
  export const getProductById = async (req, res) => {
    try {
  
      const product = await getProductByIdService(
        req.params.id
      );
  
      res.json({
        success: true,
        data: product
      });
  
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  };