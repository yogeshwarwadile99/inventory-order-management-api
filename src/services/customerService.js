const Customer = require('../models/Customer');
const CustomerDTO = require('../dtos/CustomerDTO');
const CustomerNotFoundException = require('../exceptions/CustomerNotFoundException');
const DuplicateEmailException = require('../exceptions/DuplicateEmailException');

class CustomerService {
    static async createCustomer(customerData) {
        const { name, email, phone, address } = customerData;

        const existingCustomer = await Customer.findOne({ email });
        if (existingCustomer) {
            throw new DuplicateEmailException(email);
        }

        if (!name || name.trim() === '') {
            throw new Error('Customer name is required');
        }

        const customer = new Customer({
            name,
            email,
            phone,
            address,
            status: 'ACTIVE'
        });

        await customer.save();
        return CustomerDTO.fromCustomer(customer);
    }

    static async getAllCustomers() {
        const customers = await Customer.find({ status: 'ACTIVE' });
        return CustomerDTO.fromCustomers(customers);
    }

    static async getCustomerById(customerId) {
        const customer = await Customer.findById(customerId);
        if (!customer) {
            throw new CustomerNotFoundException(customerId);
        }
        return CustomerDTO.fromCustomer(customer);
    }

    static async updateCustomer(customerId, updateData) {
        const customer = await Customer.findById(customerId);
        if (!customer) {
            throw new CustomerNotFoundException(customerId);
        }

        if (updateData.email) {
            const existingCustomer = await Customer.findOne({ 
                email: updateData.email,
                _id: { $ne: customerId }
            });
            if (existingCustomer) {
                throw new DuplicateEmailException(updateData.email);
            }
        }

        Object.assign(customer, updateData);
        await customer.save();
        return CustomerDTO.fromCustomer(customer);
    }

    static async deleteCustomer(customerId) {
        const customer = await Customer.findById(customerId);
        if (!customer) {
            throw new CustomerNotFoundException(customerId);
        }
        customer.status = 'INACTIVE';
        await customer.save();
        return { message: 'Customer deleted successfully' };
    }
}

module.exports = CustomerService;