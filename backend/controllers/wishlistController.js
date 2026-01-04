
// controllers/wishlistController.js
const Wishlist = require('../models/Wishlist');

const getWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.findOne({ userId: req.user._id })
      .populate({
        path: 'products.productId',
        select: 'name price images avgRating stockQuantity',
        populate: { path: 'artisanId', select: 'brandName' }
      });

    res.json({
      success: true,
      data: wishlist || { products: [] }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const addToWishlist = async (req, res) => {
  try {
    const { productId } = req.body;

    let wishlist = await Wishlist.findOne({ userId: req.user._id });

    if (!wishlist) {
      wishlist = await Wishlist.create({
        userId: req.user._id,
        products: [{ productId }]
      });
    } else {
      const exists = wishlist.products.some(
        p => p.productId.toString() === productId
      );

      if (exists) {
        return res.status(400).json({ 
          success: false, 
          message: 'Product already in wishlist' 
        });
      }

      wishlist.products.push({ productId });
      await wishlist.save();
    }

    await wishlist.populate('products.productId', 'name price images');

    res.json({ success: true, data: wishlist });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const removeFromWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.findOne({ userId: req.user._id });

    if (!wishlist) {
      return res.status(404).json({ success: false, message: 'Wishlist not found' });
    }

    wishlist.products = wishlist.products.filter(
      p => p.productId.toString() !== req.params.productId
    );

    await wishlist.save();

    res.json({ success: true, data: wishlist });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getWishlist, addToWishlist, removeFromWishlist };
