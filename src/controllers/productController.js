const ProductService = require('../services/productService');

class ProductController {
    // 📌 Create Product
    static async createProduct(req, res, next) {
        try {
            const product = await ProductService.createProduct(req.body);
            res.status(201).json({
                success: true,
                message: 'Product created successfully',
                data: product
            });
        } catch (error) {
            next(error);
        }
    }

    // 📌 Get All Products
    static async getAllProducts(req, res, next) {
        try {
            const result = await ProductService.getAllProducts(req.query);
            res.status(200).json({
                success: true,
                data: result.data,
                pagination: result.pagination
            });
        } catch (error) {
            next(error);
        }
    }

    // 📌 Get Product by ID
    static async getProductById(req, res, next) {
        try {
            const product = await ProductService.getProductById(req.params.id);
            res.status(200).json({
                success: true,
                data: product
            });
        } catch (error) {
            next(error);
        }
    }

    // 📌 Update Product
    static async updateProduct(req, res, next) {
        try {
            const product = await ProductService.updateProduct(req.params.id, req.body);
            res.status(200).json({
                success: true,
                message: 'Product updated successfully',
                data: product
            });
        } catch (error) {
            next(error);
        }
    }

    // 📌 Delete Product
    static async deleteProduct(req, res, next) {
        try {
            const result = await ProductService.deleteProduct(req.params.id);
            res.status(200).json({
                success: true,
                message: result.message
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = ProductController;