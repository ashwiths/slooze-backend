const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const restaurantRoutes = require('./routes/restaurantRoutes');
const orderRoutes = require('./routes/orderRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const Restaurant = require('./models/Restaurant');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/placeholder_db';

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/auth', authRoutes);
app.use('/restaurants', restaurantRoutes);
app.use('/orders', orderRoutes);
app.use('/payment', paymentRoutes);

// Root route
app.get('/', (req, res) => {
  res.send('API running 🚀');
});

// Database connection
mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log('MongoDB connected');
    try {
      const count = await Restaurant.countDocuments();
      if (count === 0) {
        await Restaurant.insertMany([
          {
            name: 'Taj Mahal Indian Cuisine',
            country: 'India',
            menu: [{ name: 'Butter Chicken', price: 15 }, { name: 'Naan', price: 3 }]
          },
          {
            name: 'American Burger Joint',
            country: 'America',
            menu: [{ name: 'Cheeseburger', price: 10 }, { name: 'Fries', price: 4 }]
          }
        ]);
        console.log('Mock restaurants seeded');
      }
    } catch (err) {
      console.error('Error seeding mock data:', err);
    }
  })
  .catch(err => console.error('MongoDB connection error:', err));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
