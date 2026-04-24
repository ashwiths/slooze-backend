const Order = require('../models/Order');

// Create order (all roles)
exports.createOrder = async (req, res) => {
    try {
        const { items } = req.body;
        
        if (!items || !Array.isArray(items) || items.length === 0) {
            return res.status(400).json({ message: 'Order must contain an array of items' });
        }
        
        // Calculate total
        const total = items.reduce((acc, item) => acc + (item.price || 0), 0);
        
        const order = new Order({
            userId: req.user.id,
            items,
            total,
            status: 'placed'
        });
        
        await order.save();
        res.status(201).json({ message: 'Order created successfully', order });
    } catch (error) {
        console.error('Error creating order:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Cancel order (admin, manager only)
exports.cancelOrder = async (req, res) => {
    try {
        const { orderId } = req.body;
        
        if (!orderId) {
            return res.status(400).json({ message: 'Order ID is required' });
        }
        
        const order = await Order.findById(orderId);
        
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }
        
        if (order.status === 'cancelled') {
            return res.status(400).json({ message: 'Order is already cancelled' });
        }
        
        order.status = 'cancelled';
        await order.save();
        
        res.json({ message: 'Order cancelled successfully', order });
    } catch (error) {
        console.error('Error cancelling order:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Checkout order (admin, manager only)
exports.checkoutOrder = async (req, res) => {
    try {
        const { orderId } = req.body;
        
        if (!orderId) {
            return res.status(400).json({ message: 'Order ID is required' });
        }
        
        const order = await Order.findById(orderId);
        
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }
        
        if (order.status === 'cancelled') {
            return res.status(400).json({ message: 'Cannot checkout a cancelled order' });
        }
        
        // Simulate payment success
        res.json({ message: 'Payment successful, order checked out', orderId: order._id, total: order.total });
    } catch (error) {
        console.error('Error checking out order:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
