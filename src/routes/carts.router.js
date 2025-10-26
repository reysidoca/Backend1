
const { Router } = require('express');
const CartManager = require('../managers/CartManager');
const ProductManager = require('../managers/ProductManager');

const router = Router();
const cm = new CartManager();
const pm = new ProductManager();

// POST /api/carts
router.post('/', async (req, res) => {
  try {
    const cart = await cm.createCart();
    res.status(201).json({ status: 'created', payload: cart });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

// GET /api/carts/:cid
router.get('/:cid', async (req, res) => {
  try {
    const { cid } = req.params;
    const cart = await cm.getById(cid);
    if (!cart) return res.status(404).json({ status: 'error', message: 'Cart not found' });
    res.json({ status: 'ok', payload: cart.products });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

// POST /api/carts/:cid/product/:pid
router.post('/:cid/product/:pid', async (req, res) => {
  try {
    const { cid, pid } = req.params;

    // Verificar que el producto exista
    const product = await pm.getById(pid);
    if (!product) return res.status(404).json({ status: 'error', message: 'Product not found' });

    const cart = await cm.addProduct(cid, pid, 1);
    if (!cart) return res.status(404).json({ status: 'error', message: 'Cart not found' });

    res.status(201).json({ status: 'created', payload: cart });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

module.exports = router;
