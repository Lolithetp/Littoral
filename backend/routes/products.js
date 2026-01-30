const express = require('express');
const router = express.Router();

// Sample products data
const products = [
  { id: 1, name: 'Casual T-Shirt', category: 'Men', price: 499, image: 'https://via.placeholder.com/300x400?text=T-Shirt', rating: 4.5, reviews: 250 },
  { id: 2, name: 'Summer Dress', category: 'Women', price: 1299, image: 'https://via.placeholder.com/300x400?text=Dress', rating: 4.7, reviews: 180 },
  { id: 3, name: 'Denim Jeans', category: 'Men', price: 1599, image: 'https://via.placeholder.com/300x400?text=Jeans', rating: 4.6, reviews: 420 },
  { id: 4, name: 'Floral Top', category: 'Women', price: 899, image: 'https://via.placeholder.com/300x400?text=Top', rating: 4.4, reviews: 150 },
  { id: 5, name: 'Cargo Pants', category: 'Men', price: 1899, image: 'https://via.placeholder.com/300x400?text=Cargo', rating: 4.5, reviews: 320 },
  { id: 6, name: 'Crop Top', category: 'Women', price: 599, image: 'https://via.placeholder.com/300x400?text=Crop', rating: 4.8, reviews: 290 },
];

// Get all products with filtering
router.get('/', (req, res) => {
  let filteredProducts = [...products];
  const { category, priceMin, priceMax, search } = req.query;

  if (category) {
    filteredProducts = filteredProducts.filter(p => p.category === category);
  }

  if (priceMin) {
    filteredProducts = filteredProducts.filter(p => p.price >= parseInt(priceMin));
  }

  if (priceMax) {
    filteredProducts = filteredProducts.filter(p => p.price <= parseInt(priceMax));
  }

  if (search) {
    filteredProducts = filteredProducts.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  res.json({ products: filteredProducts, total: filteredProducts.length });
});

// Get single product
router.get('/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  res.json(product);
});

module.exports = router;
