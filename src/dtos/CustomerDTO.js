class CustomerDTO {
    constructor(customer) {
        this.id = customer._id;
        this.name = customer.name;
        this.email = customer.email;
        this.phone = customer.phone;
        this.address = customer.address;
        this.status = customer.status;
        this.createdAt = customer.createdAt;
        this.updatedAt = customer.updatedAt;
    }

    static fromCustomer(customer) {
        return new CustomerDTO(customer);
    }

    static fromCustomers(customers) {
        return customers.map(customer => new CustomerDTO(customer));
    }
}

module.exports = CustomerDTO;