const InventoryService = require('../services/inventoryService');

class InventoryController {
    // 📌 Get All Inventory
    static async getAllInventory(req, res, next) {
        try {
            const inventory = await InventoryService.getAllInventory();
            res.status(200).json({
                success: true,
                data: inventory
            });
        } catch (error) {
            next(error);
        }
    }

    // 📌 Get Inventory by Product
    static async getInventoryByProduct(req, res, next) {
        try {
            const inventory = await InventoryService.getInventoryByProduct(req.params.productId);
            res.status(200).json({
                success: true,
                data: inventory
            });
        } catch (error) {
            next(error);
        }
    }

    // 📌 Add Stock
    static async addStock(req, res, next) {
        try {
            const { quantity } = req.body;
            const result = await InventoryService.addStock(req.params.productId, quantity);
            res.status(200).json({
                success: true,
                message: 'Stock added successfully',
                data: result
            });
        } catch (error) {
            next(error);
        }
    }

    // 📌 Reduce Stock
    static async reduceStock(req, res, next) {
        try {
            const { quantity } = req.body;
            const result = await InventoryService.reduceStock(req.params.productId, quantity);
            res.status(200).json({
                success: true,
                message: 'Stock reduced successfully',
                data: result
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = InventoryController;