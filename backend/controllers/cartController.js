// controllers/cartController.js
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// @desc    Get user cart
// @route   GET /api/cart
// @access  Private
const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user._id })
      .populate({
        path: 'items.productId',
        select: 'name price images stockQuantity isActive',
        populate: {
          path: 'artisanId',
          select: 'brandName'
        }
      });

    if (!cart) {
      return res.json({
        success: true,
        data: { items: [], totalItems: 0, totalPrice: 0 }
      });
    }

    // Calculate totals
    const totalPrice = cart.items.reduce((sum, item) => {
      if (item.productId && item.productId.isActive) {
        return sum + (item.productId.price * item.quantity);
      }
      return sum;
    }, 0);

    res.json({
      success: true,
      data: {
        items: cart.items,
        totalItems: cart.items.length,
        totalPrice
      }
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// @desc    Add item to cart
// @route   POST /api/cart
// @access  Private
const addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1, customizationNotes } = req.body;

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ 
        success: false, 
        message: 'Product not found' 
      });
    }

    if (!product.isActive) {
      return res.status(400).json({ 
        success: false, 
        message: 'Product is not available' 
      });
    }

    if (product.stockQuantity < quantity) {
      return res.status(400).json({ 
        success: false, 
        message: 'Insufficient stock' 
      });
    }

    let cart = await Cart.findOne({ userId: req.user._id });

    if (!cart) {
      // Create new cart
      cart = await Cart.create({
        userId: req.user._id,
        items: [{ productId, quantity, customizationNotes }]
      });
    } else {
      // Check if product already in cart
      const itemIndex = cart.items.findIndex(
        item => item.productId.toString() === productId
      );

      if (itemIndex > -1) {
        // Update quantity
        cart.items[itemIndex].quantity += quantity;
        if (customizationNotes) {
          cart.items[itemIndex].customizationNotes = customizationNotes;
        }
      } else {
        // Add new item
        cart.items.push({ productId, quantity, customizationNotes });
      }

      await cart.save();
    }

    // Populate and return
    await cart.populate('items.productId', 'name price images');

    res.json({
      success: true,
      data: cart
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// @desc    Update cart item
// @route   PUT /api/cart/:productId
// @access  Private
const updateCartItem = async (req, res) => {
  try {
    const { quantity, customizationNotes } = req.body;

    const cart = await Cart.findOne({ userId: req.user._id });
    if (!cart) {
      return res.status(404).json({ 
        success: false, 
        message: 'Cart not found' 
      });
    }

    const itemIndex = cart.items.findIndex(
      item => item.productId.toString() === req.params.productId
    );

    if (itemIndex === -1) {
      return res.status(404).json({ 
        success: false, 
        message: 'Item not found in cart' 
      });
    }

    if (quantity !== undefined) {
      cart.items[itemIndex].quantity = quantity;
    }
    if (customizationNotes !== undefined) {
      cart.items[itemIndex].customizationNotes = customizationNotes;
    }

    await cart.save();
    await cart.populate('items.productId', 'name price images');

    res.json({
      success: true,
      data: cart
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:productId
// @access  Private
const removeFromCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user._id });
    if (!cart) {
      return res.status(404).json({ 
        success: false, 
        message: 'Cart not found' 
      });
    }

    cart.items = cart.items.filter(
      item => item.productId.toString() !== req.params.productId
    );

    await cart.save();

    res.json({
      success: true,
      data: cart
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// @desc    Clear cart
// @route   DELETE /api/cart
// @access  Private
const clearCart = async (req, res) => {
  try {
    await Cart.findOneAndUpdate(
      { userId: req.user._id },
      { items: [] },
      { new: true }
    );

    res.json({
      success: true,
      message: 'Cart cleared successfully'
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart
};