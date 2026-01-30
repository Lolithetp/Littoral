const express = require('express');
const router = express.Router();

// Simple cart storage (in production, use database and sessions)
const carts = {};

// Get cart
router.get('/:userId', (req, res) => {
  const { userId } = req.params;
  const cart = carts[userId] || { items: [], total: 0 };
  res.json(cart);
});

// Add to cart
router.post('/:userId/add', (req, res) => {
  const { userId } = req.params;
  const { productId, quantity, price, name } = req.body;

  if (!carts[userId]) {
    carts[userId] = { items: [], total: 0 };
  }

  const existingItem = carts[userId].items.find(item => item.productId === productId);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    carts[userId].items.push({ productId, quantity, price, name });
  }

  carts[userId].total = carts[userId].items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  res.json(carts[userId]);
});

// Remove from cart
router.post('/:userId/remove', (req, res) => {
  const { userId } = req.params;
  const { productId } = req.body;

  if (carts[userId]) {
    carts[userId].items = carts[userId].items.filter(item => item.productId !== productId);
    carts[userId].total = carts[userId].items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  res.json(carts[userId] || { items: [], total: 0 });
});

// Clear cart
router.post('/:userId/clear', (req, res) => {
  const { userId } = req.params;
  carts[userId] = { items: [], total: 0 };
  res.json(carts[userId]);
});

module.exports = router;
