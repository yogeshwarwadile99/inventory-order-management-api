class OrderDTO {
    constructor(order) {
        this.id = order._id;
        this.orderNumber = order.orderNumber;
        this.customerId = order.customerId;
        this.orderDate = order.orderDate;
        this.items = order.items;
        this.totalAmount = order.totalAmount;
        this.status = order.status;
        this.shippingAddress = order.shippingAddress;
        this.createdAt = order.createdAt;
        this.updatedAt = order.updatedAt;
    }

    static fromOrder(order) {
        return new OrderDTO(order);
    }

    static fromOrders(orders) {
        return orders.map(order => new OrderDTO(order));
    }
}

module.exports = OrderDTO;