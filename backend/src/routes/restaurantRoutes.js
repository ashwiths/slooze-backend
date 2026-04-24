const express = require('express');
const router = express.Router();
const { getRestaurants } = require('../controllers/restaurantController');
const protect = require('../middleware/auth');

// GET /restaurants - use auth middleware to restrict access
router.get('/', protect, getRestaurants);

module.exports = router;
