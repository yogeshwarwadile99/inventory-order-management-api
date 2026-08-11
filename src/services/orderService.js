const Order = require('../models/Order');
const Product = require('../models/Product');
const Customer = require('../models/Customer');
const OrderDTO = require('../dtos/OrderDTO');
const CustomerNotFoundException = require('../exceptions/CustomerNotFoundException');
const ProductNotFoundException = require('../exceptions/ProductNotFoundException');
const InsufficientStockException = require('../exceptions/InsufficientStockException');
const InvalidOrderException = require('../exceptions/InvalidOrderException');
const InvalidOrderStatusException = require('../exceptions/InvalidOrderStatusException');

class OrderService {
    // 📌 Create Order
    static async createOrder(orderData) {
        const { customerId, items, shippingAddress, notes } = orderData;

        // Business Rule: Customer must exist
        const customer = await Customer.findById(customerId);
        if (!customer) {
            throw new CustomerNotFoundException(customerId);
        }

        // Business Rule: Customer must be active
        if (customer.status !== 'ACTIVE') {
            throw new InvalidOrderException('Customer is not active');
        }

        // Business Rule: Items cannot be empty
        if (!items || items.length === 0) {
            throw new InvalidOrderException('Order must contain at least one item');
        }

        let totalAmount = 0;
        const orderItems = [];

        // Process each item
        for (const item of items) {
            const { productId, quantity } = item;

            // Business Rule: Quantity must be greater than zero
            if (quantity <= 0) {
                throw new InvalidOrderException('Quantity must be greater than zero');
            }

            // Business Rule: Product must exist
            const product = await Product.findById(productId);
            if (!product) {
                throw new ProductNotFoundException(productId);
            }

            // Business Rule: Product must be active
            if (product.status === 'INACTIVE') {
                throw new InvalidOrderException(`Product ${product.productName} is inactive`);
            }

            // Business Rule: Check stock availability
            if (product.stockQuantity < quantity) {
                throw new InsufficientStockException(product.productName, product.stockQuantity, quantity);
            }

            const subtotal = product.price * quantity;
            totalAmount += subtotal;

            orderItems.push({
                productId,
                quantity,
                unitPrice: product.price,
                subtotal
            });

            // Reduce inventory
            product.stockQuantity -= quantity;
            if (product.stockQuantity === 0) {
                product.status = 'OUT_OF_STOCK';
            }
            await product.save();
        }

        // Generate Order Number
        const date = new Date();
        const prefix = `ORD-${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}`;
        const count = await Order.countDocuments();
        const orderNumber = `${prefix}-${String(count + 1).padStart(4, '0')}`;

        // Create order
        const order = new Order({
            orderNumber,
            customerId,
            items: orderItems,
            totalAmount,
            shippingAddress: shippingAddress || customer.address,
            notes,
            status: 'PLACED'
        });

        await order.save();
        return OrderDTO.fromOrder(order);
    }

    // 📌 Get All Orders
    static async getAllOrders(filters = {}) {
        const { status, page = 0, size = 10 } = filters;
        
        let query = {};
        if (status) {
            query.status = status;
        }

        const orders = await Order.find(query)
            .populate('customerId', 'name email')
            .populate('items.productId', 'productName')
            .skip(page * size)
            .limit(parseInt(size));

        const total = await Order.countDocuments(query);

        return {
            data: OrderDTO.fromOrders(orders),
            pagination: {
                page: parseInt(page),
                size: parseInt(size),
                total,
                totalPages: Math.ceil(total / size)
            }
        };
    }

    // 📌 Get Order by ID
    static async getOrderById(orderId) {
        const order = await Order.findById(orderId)
            .populate('customerId', 'name email')
            .populate('items.productId', 'productName category');
        
        if (!order) {
            throw new Error('Order not found');
        }
        return OrderDTO.fromOrder(order);
    }

    // 📌 Update Order Status
    static async updateOrderStatus(orderId, newStatus) {
        const order = await Order.findById(orderId);
        if (!order) {
            throw new Error('Order not found');
        }

        const validTransitions = {
            'PLACED': ['CONFIRMED', 'CANCELLED'],
            'CONFIRMED': ['PROCESSING', 'CANCELLED'],
            'PROCESSING': ['SHIPPED', 'CANCELLED'],
            'SHIPPED': ['DELIVERED'],
            'DELIVERED': [],
            'CANCELLED': []
        };

        if (!validTransitions[order.status] || !validTransitions[order.status].includes(newStatus)) {
            throw new InvalidOrderStatusException(order.status, newStatus);
        }

        order.status = newStatus;
        await order.save();
        return OrderDTO.fromOrder(order);
    }

    // 📌 Get Orders by Customer
    static async getOrdersByCustomer(customerId) {
        const orders = await Order.find({ customerId })
            .populate('items.productId', 'productName');
        return OrderDTO.fromOrders(orders);
    }
}

module.exports = OrderService;