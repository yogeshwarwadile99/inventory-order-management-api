class InvalidOrderException extends Error {
    constructor(message) {
        super(message);
        this.name = 'InvalidOrderException';
        this.statusCode = 400;
    }
}

module.exports = InvalidOrderException;