class CustomerNotFoundException extends Error {
    constructor(customerId) {
        super(`Customer with ID ${customerId} not found`);
        this.name = 'CustomerNotFoundException';
        this.statusCode = 404;
    }
}

module.exports = CustomerNotFoundException;