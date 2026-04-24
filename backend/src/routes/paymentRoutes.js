const express = require('express');
const router = express.Router();
const { createPayment, getPayments } = require('../controllers/paymentController');
const protect = require('../middleware/auth');
const checkRole = require('../middleware/role');

router.post('/', protect, checkRole(['admin']), createPayment);
router.get('/', protect, checkRole(['admin']), getPayments);

module.exports = router;
