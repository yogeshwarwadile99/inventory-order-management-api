class ProductNotFoundException extends Error {
    constructor(productId) {
        super(`Product with ID ${productId} not found`);
        this.name = 'ProductNotFoundException';
        this.statusCode = 404;
    }
}

module.exports = ProductNotFoundException;