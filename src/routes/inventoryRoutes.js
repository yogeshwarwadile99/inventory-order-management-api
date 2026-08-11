const express = require('express');
const router = express.Router();
const InventoryController = require('../controllers/inventoryController');

router.get('/', InventoryController.getAllInventory);
router.get('/:productId', InventoryController.getInventoryByProduct);
router.put('/:productId/add', InventoryController.addStock);
router.put('/:productId/reduce', InventoryController.reduceStock);

module.exports = router;