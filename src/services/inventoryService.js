const Product = require('../models/Product');
const ProductNotFoundException = require('../exceptions/ProductNotFoundException');

class InventoryService {
    // 📌 Get All Inventory
    static async getAllInventory() {
        const products = await Product.find({}, 'productName category price stockQuantity status');
        return products;
    }

    // 📌 Get Inventory by Product
    static async getInventoryByProduct(productId) {
        const product = await Product.findById(productId, 'productName category price stockQuantity status');
        if (!product) {
            throw new ProductNotFoundException(productId);
        }
        return product;
    }

    // 📌 Add Stock
    static async addStock(productId, quantity) {
        const product = await Product.findById(productId);
        if (!product) {
            throw new ProductNotFoundException(productId);
        }

        if (quantity <= 0) {
            throw new Error('Quantity must be greater than zero');
        }

        product.stockQuantity += quantity;
        if (product.stockQuantity > 0 && product.status === 'OUT_OF_STOCK') {
            product.status = 'ACTIVE';
        }
        await product.save();
        return {
            productId: product._id,
            productName: product.productName,
            stockQuantity: product.stockQuantity,
            status: product.status
        };
    }

    // 📌 Reduce Stock
    static async reduceStock(productId, quantity) {
        const product = await Product.findById(productId);
        if (!product) {
            throw new ProductNotFoundException(productId);
        }

        if (quantity <= 0) {
            throw new Error('Quantity must be greater than zero');
        }

        if (product.stockQuantity < quantity) {
            throw new Error(`Insufficient stock. Available: ${product.stockQuantity}`);
        }

        product.stockQuantity -= quantity;
        if (product.stockQuantity === 0) {
            product.status = 'OUT_OF_STOCK';
        }
        await product.save();
        return {
            productId: product._id,
            productName: product.productName,
            stockQuantity: product.stockQuantity,
            status: product.status
        };
    }
}

module.exports = InventoryService;