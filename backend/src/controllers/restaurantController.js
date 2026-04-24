const Restaurant = require('../models/Restaurant');

exports.getRestaurants = async (req, res) => {
    try {
        const country = req.user.country;
        
        if (!country) {
            return res.status(400).json({ message: 'User country not found in token' });
        }
        
        // Fetch restaurants based on logged-in user's country
        const restaurants = await Restaurant.find({ country });
        
        // Return only restaurants matching that country
        res.json(restaurants);
    } catch (error) {
        console.error('Error fetching restaurants:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
