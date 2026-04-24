const Payment = require('../models/Payment');

exports.createPayment = async (req, res) => {
    try {
        console.log("Request body:", req.body);
        const { type, details } = req.body;
        
        // Extract userId from the logged-in user (injected by protect middleware)
        const userId = req.user.id;
        
        if (!type || !details) {
            return res.status(400).json({ message: 'Missing required fields' });
        }
        
        const payment = new Payment({
            userId,
            type,
            details
        });
        
        await payment.save();
        res.status(201).json({ message: 'Payment method added', payment });
    } catch (error) {
        console.error('Error creating payment:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getPayments = async (req, res) => {
    try {
        const payments = await Payment.find().populate('userId', 'name email');
        res.json(payments);
    } catch (error) {
        console.error('Error fetching payments:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
