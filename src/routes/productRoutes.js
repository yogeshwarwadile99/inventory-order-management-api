const express = require('express');
const router = express.Router();
const ProductController = require('../controllers/productController');

// POST /api/products - Create Product
router.post('/', ProductController.createProduct);

// GET /api/products - Get All Products
router.get('/', ProductController.getAllProducts);

// GET /api/products/:id - Get Product by ID
router.get('/:id', ProductController.getProductById);

// PUT /api/products/:id - Update Product
router.put('/:id', ProductController.updateProduct);

// DELETE /api/products/:id - Delete Product
router.delete('/:id', ProductController.deleteProduct);

module.exports = router;