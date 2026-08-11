class DuplicateEmailException extends Error {
    constructor(email) {
        super(`Email ${email} already exists`);
        this.name = 'DuplicateEmailException';
        this.statusCode = 400;
    }
}

module.exports = DuplicateEmailException;