
const { Router } = require('express');
const ProductManager = require('../managers/ProductManager');

const router = Router();
const pm = new ProductManager();

// GET /api/products
router.get('/', async (req, res) => {
  try {
    const products = await pm.getAll();
    res.json({ status: 'ok', payload: products });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

// GET /api/products/:pid
router.get('/:pid', async (req, res) => {
  try {
    const { pid } = req.params;
    const product = await pm.getById(pid);
    if (!product) return res.status(404).json({ status: 'error', message: 'Product not found' });
    res.json({ status: 'ok', payload: product });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

// POST /api/products
router.post('/', async (req, res) => {
  try {
    const product = await pm.create(req.body || {});
    res.status(201).json({ status: 'created', payload: product });
  } catch (err) {
    res.status(400).json({ status: 'error', message: err.message });
  }
});

// PUT /api/products/:pid
router.put('/:pid', async (req, res) => {
  try {
    const { pid } = req.params;
    const updated = await pm.update(pid, req.body || {});
    if (!updated) return res.status(404).json({ status: 'error', message: 'Product not found' });
    res.json({ status: 'ok', payload: updated });
  } catch (err) {
    res.status(400).json({ status: 'error', message: err.message });
  }
});

// DELETE /api/products/:pid
router.delete('/:pid', async (req, res) => {
  try {
    const { pid } = req.params;
    const ok = await pm.delete(pid);
    if (!ok) return res.status(404).json({ status: 'error', message: 'Product not found' });
    res.json({ status: 'ok', message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

module.exports = router;
