class InvalidOrderStatusException extends Error {
    constructor(currentStatus, targetStatus) {
        super(`Invalid status transition from ${currentStatus} to ${targetStatus}`);
        this.name = 'InvalidOrderStatusException';
        this.statusCode = 400;
    }
}

module.exports = InvalidOrderStatusException;