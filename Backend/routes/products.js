import express from 'express';
import { getProducts, getProductById, seedProducts } from '../controllers/productController.js';

const router = express.Router();

// Public routes
router.get('/', getProducts);
router.get('/:id', getProductById);

// Seed route (for initial data setup)
router.post('/seed', seedProducts);

export default router;