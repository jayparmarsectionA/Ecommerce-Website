import express from 'express';
import Cart from '../models/Cart';
import { verifyToken } from './middleware';

const router = express.Router();

// GET user cart
router.get('/', verifyToken, async (req, res) => {
  const userId = (req as any).user?.id;
  console.log('[CART GET] userId from token:', userId); 

  try {
    const cart = await Cart.findOne({ userId })
      .populate('items.productId'); // pull full product details

    console.log('[CART GET] Cart found:', cart); 

    if (!cart) {
      return res.json({ items: [] });
    }

    res.json(cart);
  } catch (err) {
    console.error('[CART GET] Error:', err);
    res.status(500).json({ message: 'Error fetching cart' });
  }
});


// POST/Update user cart
router.post('/', verifyToken, async (req, res) => {
  const userId = (req as any).user?.id;
  console.log('[CART POST] userId from token:', userId); 
  console.log('[CART POST] Incoming items:', req.body.items);

  try {
    let cart = await Cart.findOne({ userId });

    if (!cart) {
      console.log('[CART POST] No cart found, creating new.');
      cart = new Cart({ userId, items: req.body.items });
    } else {
      console.log('[CART POST] Updating existing cart.');
      cart.items = req.body.items;
    }

    await cart.save();
    console.log('[CART POST] Cart saved:', cart);
    res.json(cart);
  } catch (err) {
    console.error('[CART POST] Error:', err);
    res.status(500).json({ message: 'Error saving cart' });
  }
});

export default router;
