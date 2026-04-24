const mongoose = require('mongoose');

const menuSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true }
}, { _id: false });

const restaurantSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    country: {
        type: String,
        enum: ['India', 'America'],
        required: true,
    },
    menu: [menuSchema]
}, { timestamps: true });

module.exports = mongoose.model('Restaurant', restaurantSchema);
