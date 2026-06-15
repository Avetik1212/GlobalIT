// ── Routes: /api/products ────────────────────────────────────
// Урок 10: полный CRUD через Express Router

const router  = require('express').Router();
const auth    = require('../middleware/auth');
const Product = require('../models/Product');

// GET /api/products — получить все продукты (с фильтрацией)
router.get('/', async (req, res) => {
  try {
    const { category, inStock, sort, limit = 10, page = 1 } = req.query;

    const filter = {};
    if (category) filter.category = category;
    if (inStock !== undefined) filter.inStock = inStock === 'true';

    const sortObj = sort === 'price_asc'  ? { price:  1 }
                  : sort === 'price_desc' ? { price: -1 }
                  : { createdAt: -1 };

    const skip     = (Number(page) - 1) * Number(limit);
    const products = await Product.find(filter).sort(sortObj).skip(skip).limit(Number(limit));
    const total    = await Product.countDocuments(filter);

    res.json({
      data:  products,
      total,
      page:  Number(page),
      pages: Math.ceil(total / Number(limit)),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/products/:id — получить один продукт
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/products — создать продукт (только авторизованным)
router.post('/', auth, async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT /api/products/:id — полное обновление
router.put('/:id', auth, async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PATCH /api/products/:id — частичное обновление
router.patch('/:id', auth, async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE /api/products/:id — удалить продукт
router.delete('/:id', auth, async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json({ message: 'Product deleted', id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
