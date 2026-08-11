const Order = require('../models/Order');
const Product = require('../models/Product');

class ReportController {
    // 📌 Orders Report
    static async getOrdersReport(req, res, next) {
        try {
            const totalOrders = await Order.countDocuments();
            const totalSales = await Order.aggregate([
                { $match: { status: { $ne: 'CANCELLED' } } },
                { $group: { _id: null, total: { $sum: '$totalAmount' } } }
            ]);
            const cancelledOrders = await Order.countDocuments({ status: 'CANCELLED' });
            const ordersByStatus = await Order.aggregate([
                { $group: { _id: '$status', count: { $sum: 1 } } }
            ]);

            res.status(200).json({
                success: true,
                data: {
                    totalOrders,
                    totalSales: totalSales[0]?.total || 0,
                    cancelledOrders,
                    ordersByStatus
                }
            });
        } catch (error) {
            next(error);
        }
    }

    // 📌 Sales Report
    static async getSalesReport(req, res, next) {
        try {
            // Top selling products
            const topProducts = await Order.aggregate([
                { $match: { status: { $ne: 'CANCELLED' } } },
                { $unwind: '$items' },
                { $group: { 
                    _id: '$items.productId', 
                    totalSold: { $sum: '$items.quantity' },
                    totalRevenue: { $sum: '$items.subtotal' }
                }},
                { $sort: { totalSold: -1 } },
                { $limit: 10 }
            ]);

            // Populate product details
            const productIds = topProducts.map(p => p._id);
            const products = await Product.find({ _id: { $in: productIds } });
            
            const topProductsWithDetails = topProducts.map(p => {
                const product = products.find(pr => pr._id.toString() === p._id.toString());
                return {
                    productId: p._id,
                    productName: product?.productName || 'Unknown',
                    category: product?.category || 'Unknown',
                    totalSold: p.totalSold,
                    totalRevenue: p.totalRevenue
                };
            });

            // Revenue by category
            const revenueByCategory = await Order.aggregate([
                { $match: { status: { $ne: 'CANCELLED' } } },
                { $unwind: '$items' },
                { $lookup: {
                    from: 'products',
                    localField: 'items.productId',
                    foreignField: '_id',
                    as: 'product'
                }},
                { $unwind: '$product' },
                { $group: {
                    _id: '$product.category',
                    revenue: { $sum: '$items.subtotal' },
                    unitsSold: { $sum: '$items.quantity' }
                }},
                { $sort: { revenue: -1 } }
            ]);

            res.status(200).json({
                success: true,
                data: {
                    topProducts: topProductsWithDetails,
                    revenueByCategory
                }
            });
        } catch (error) {
            next(error);
        }
    }

    // 📌 Inventory Report
    static async getInventoryReport(req, res, next) {
        try {
            const totalProducts = await Product.countDocuments();
            const lowStockProducts = await Product.find({ stockQuantity: { $lt: 10 } });
            const outOfStockProducts = await Product.find({ stockQuantity: 0 });
            const totalStockValue = await Product.aggregate([
                { $group: { _id: null, total: { $sum: { $multiply: ['$price', '$stockQuantity'] } } } }
            ]);

            res.status(200).json({
                success: true,
                data: {
                    totalProducts,
                    lowStockProducts: lowStockProducts.length,
                    outOfStockProducts: outOfStockProducts.length,
                    totalStockValue: totalStockValue[0]?.total || 0,
                    lowStockDetails: lowStockProducts.map(p => ({
                        id: p._id,
                        name: p.productName,
                        stock: p.stockQuantity,
                        category: p.category,
                        price: p.price
                    })),
                    outOfStockDetails: outOfStockProducts.map(p => ({
                        id: p._id,
                        name: p.productName,
                        category: p.category
                    }))
                }
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = ReportController;