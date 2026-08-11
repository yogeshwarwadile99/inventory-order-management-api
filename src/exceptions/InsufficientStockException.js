class InsufficientStockException extends Error {
    constructor(productName, available, requested) {
        super(`Insufficient stock for ${productName}. Available: ${available}, Requested: ${requested}`);
        this.name = 'InsufficientStockException';
        this.statusCode = 400;
    }
}

module.exports = InsufficientStockException;