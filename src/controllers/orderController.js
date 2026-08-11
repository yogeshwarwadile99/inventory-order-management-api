const OrderService = require('../services/orderService');

class OrderController {
    // 📌 Create Order
    static async createOrder(req, res, next) {
        try {
            const order = await OrderService.createOrder(req.body);
            res.status(201).json({
                success: true,
                message: 'Order created successfully',
                data: order
            });
        } catch (error) {
            next(error);
        }
    }

    // 📌 Get All Orders
    static async getAllOrders(req, res, next) {
        try {
            const result = await OrderService.getAllOrders(req.query);
            res.status(200).json({
                success: true,
                data: result.data,
                pagination: result.pagination
            });
        } catch (error) {
            next(error);
        }
    }

    // 📌 Get Order by ID
    static async getOrderById(req, res, next) {
        try {
            const order = await OrderService.getOrderById(req.params.id);
            res.status(200).json({
                success: true,
                data: order
            });
        } catch (error) {
            next(error);
        }
    }

    // 📌 Update Order Status
    static async updateOrderStatus(req, res, next) {
        try {
            const { status } = req.body;
            const order = await OrderService.updateOrderStatus(req.params.id, status);
            res.status(200).json({
                success: true,
                message: 'Order status updated successfully',
                data: order
            });
        } catch (error) {
            next(error);
        }
    }

    // 📌 Get Orders by Customer
    static async getOrdersByCustomer(req, res, next) {
        try {
            const orders = await OrderService.getOrdersByCustomer(req.params.customerId);
            res.status(200).json({
                success: true,
                data: orders
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = OrderController;