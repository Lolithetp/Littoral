const express = require('express');
const router = express.Router();

// Simple orders storage
const orders = {};
let orderCounter = 1000;

// Create order
router.post('/', (req, res) => {
  const { userId, items, total, shippingAddress } = req.body;

  const orderId = orderCounter++;
  orders[orderId] = {
    id: orderId,
    userId,
    items,
    total,
    shippingAddress,
    status: 'confirmed',
    createdAt: new Date(),
  };

  res.status(201).json({
    message: 'Order placed successfully',
    order: orders[orderId],
  });
});

// Get user orders
router.get('/user/:userId', (req, res) => {
  const { userId } = req.params;
  const userOrders = Object.values(orders).filter(order => order.userId === parseInt(userId));
  res.json(userOrders);
});

// Get order details
router.get('/:orderId', (req, res) => {
  const { orderId } = req.params;
  const order = orders[orderId];

  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }

  res.json(order);
});

module.exports = router;
