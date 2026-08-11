const Product = require('../models/Product');
const ProductDTO = require('../dtos/ProductDTO');
const ProductNotFoundException = require('../exceptions/ProductNotFoundException');

class ProductService {
    static async createProduct(productData) {
        const { productName, category, price, stockQuantity, description } = productData;

        if (price < 0) {
            throw new Error('Product price cannot be negative');
        }

        if (stockQuantity < 0) {
            throw new Error('Stock quantity cannot be negative');
        }

        if (!productName || productName.trim() === '') {
            throw new Error('Product name is required');
        }

        const product = new Product({
            productName,
            category,
            price,
            stockQuantity: stockQuantity || 0,
            description,
            status: stockQuantity > 0 ? 'ACTIVE' : 'OUT_OF_STOCK'
        });

        await product.save();
        return ProductDTO.fromProduct(product);
    }

    static async getAllProducts(filters = {}) {
        const { category, minPrice, maxPrice, search, page = 0, size = 10 } = filters;
        
        let query = {};
        
        if (category) {
            query.category = category;
        }
        
        if (minPrice || maxPrice) {
            query.price = {};
            if (minPrice) query.price.$gte = parseFloat(minPrice);
            if (maxPrice) query.price.$lte = parseFloat(maxPrice);
        }
        
        if (search) {
            query.productName = { $regex: search, $options: 'i' };
        }

        const products = await Product.find(query)
            .skip(page * size)
            .limit(parseInt(size));

        const total = await Product.countDocuments(query);

        return {
            data: ProductDTO.fromProducts(products),
            pagination: {
                page: parseInt(page),
                size: parseInt(size),
                total,
                totalPages: Math.ceil(total / size)
            }
        };
    }

    static async getProductById(productId) {
        const product = await Product.findById(productId);
        if (!product) {
            throw new ProductNotFoundException(productId);
        }
        return ProductDTO.fromProduct(product);
    }

    static async updateProduct(productId, updateData) {
        const product = await Product.findById(productId);
        if (!product) {
            throw new ProductNotFoundException(productId);
        }

        if (updateData.price && updateData.price < 0) {
            throw new Error('Product price cannot be negative');
        }

        if (updateData.stockQuantity && updateData.stockQuantity < 0) {
            throw new Error('Stock quantity cannot be negative');
        }

        Object.assign(product, updateData);
        
        if (product.stockQuantity === 0) {
            product.status = 'OUT_OF_STOCK';
        } else if (product.stockQuantity > 0 && product.status === 'OUT_OF_STOCK') {
            product.status = 'ACTIVE';
        }

        await product.save();
        return ProductDTO.fromProduct(product);
    }

    static async deleteProduct(productId) {
        const product = await Product.findById(productId);
        if (!product) {
            throw new ProductNotFoundException(productId);
        }
        await product.deleteOne();
        return { message: 'Product deleted successfully' };
    }
}

module.exports = ProductService;