import express from 'express';
import { products } from '../../src/data/Products';

const router = express.Router();

// READ ALL
router.get('/', async (_req, res) => {
  try {
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : String(err) });
  }
});

// READ ONE
router.get('/:id', async (req, res) => {
  try {
    const product = products.find((p) => p.id === req.params.id); // use id, not _id
    if (!product) return res.status(404).json({ error: 'Not found' });
    res.json(product);
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : String(err) });
  }
});

export default router;
