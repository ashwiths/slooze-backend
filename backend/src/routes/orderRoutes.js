const express = require('express');
const router = express.Router();
const { createOrder, cancelOrder, checkoutOrder } = require('../controllers/orderController');
const protect = require('../middleware/auth');
const checkRole = require('../middleware/role');

// POST /orders -> createOrder (all roles)
router.post('/', protect, createOrder);

// POST /orders/cancel -> cancelOrder (admin, manager only)
router.post('/cancel', protect, checkRole(['admin', 'manager']), cancelOrder);

// POST /orders/checkout -> checkoutOrder (admin, manager only)
router.post('/checkout', protect, checkRole(['admin', 'manager']), checkoutOrder);

module.exports = router;
