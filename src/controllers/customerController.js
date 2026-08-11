const CustomerService = require('../services/customerService');

class CustomerController {
    static async createCustomer(req, res, next) {
        try {
            const customer = await CustomerService.createCustomer(req.body);
            res.status(201).json({
                success: true,
                message: 'Customer created successfully',
                data: customer
            });
        } catch (error) {
            next(error);
        }
    }

    static async getAllCustomers(req, res, next) {
        try {
            const customers = await CustomerService.getAllCustomers();
            res.status(200).json({
                success: true,
                data: customers
            });
        } catch (error) {
            next(error);
        }
    }

    static async getCustomerById(req, res, next) {
        try {
            const customer = await CustomerService.getCustomerById(req.params.id);
            res.status(200).json({
                success: true,
                data: customer
            });
        } catch (error) {
            next(error);
        }
    }

    static async updateCustomer(req, res, next) {
        try {
            const customer = await CustomerService.updateCustomer(req.params.id, req.body);
            res.status(200).json({
                success: true,
                message: 'Customer updated successfully',
                data: customer
            });
        } catch (error) {
            next(error);
        }
    }

    static async deleteCustomer(req, res, next) {
        try {
            const result = await CustomerService.deleteCustomer(req.params.id);
            res.status(200).json({
                success: true,
                message: result.message
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = CustomerController;