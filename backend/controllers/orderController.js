
// controllers/orderController.js
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const DeliveryTracking = require('../models/DeliveryTracking');
const { generateOrderNumber } = require('../utils/orderNumberGenerator');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const createOrder = async (req, res) => {
  try {
    const { 
      items, 
      shippingAddress, 
      billingAddress, 
      paymentMethod,
      paymentDetails 
    } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'No order items' 
      });
    }

    // Validate and prepare order items
    let subtotal = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.productId)
        .populate('artisanId');

      if (!product || !product.isActive) {
        return res.status(400).json({ 
          success: false, 
          message: `Product ${item.productId} is not available` 
        });
      }

      if (product.stockQuantity < item.quantity) {
        return res.status(400).json({ 
          success: false, 
          message: `Insufficient stock for ${product.name}` 
        });
      }

      const itemTotal = product.price * item.quantity;
      subtotal += itemTotal;

      orderItems.push({
        productId: product._id,
        artisanId: product.artisanId._id,
        name: product.name,
        quantity: item.quantity,
        unitPrice: product.price,
        totalPrice: itemTotal,
        customizationNotes: item.customizationNotes || ''
      });

      // Reduce stock
      product.stockQuantity -= item.quantity;
      await product.save();
    }

    // Calculate totals (you can add shipping and tax logic)
    const shippingCost = subtotal > 500 ? 0 : 50; // Free shipping above ₹500
    const tax = subtotal * 0.18; // 18% GST
    const totalAmount = subtotal + shippingCost + tax;

    // Create order
    const order = await Order.create({
      orderNumber: generateOrderNumber(),
      customerId: req.user._id,
      items: orderItems,
      pricing: {
        subtotal,
        shippingCost,
        tax,
        totalAmount
      },
      shippingAddress,
      billingAddress,
      paymentMethod,
      paymentDetails,
      paymentStatus: 'completed' // In real scenario, verify payment first
    });

    // Create delivery tracking
    await DeliveryTracking.create({
      orderId: order._id,
      currentStatus: 'Order Placed',
      trackingEvents: [{
        eventType: 'Order Created',
        description: 'Your order has been placed successfully',
        location: 'Online',
        eventTime: new Date()
      }]
    });

    // Clear cart
    await Cart.findOneAndUpdate(
      { userId: req.user._id },
      { items: [] }
    );

    res.status(201).json({
      success: true,
      data: order
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// @desc    Get user orders
// @route   GET /api/orders
// @access  Private
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({ customerId: req.user._id })
      .sort('-createdAt')
      .populate('items.productId', 'name images')
      .populate('items.artisanId', 'brandName');

    res.json({
      success: true,
      data: orders
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// @desc    Get single order
// @route   GET /api/orders/:id
// @access  Private
const getOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('items.productId', 'name images')
      .populate('items.artisanId', 'brandName location');

    if (!order) {
      return res.status(404).json({ 
        success: false, 
        message: 'Order not found' 
      });
    }

    // Check authorization
    if (order.customerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ 
        success: false, 
        message: 'Not authorized to view this order' 
      });
    }

    // Get delivery tracking
    const tracking = await DeliveryTracking.findOne({ orderId: order._id });

    res.json({
      success: true,
      data: {
        order,
        tracking
      }
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// @desc    Update order status
// @route   PUT /api/orders/:id
// @access  Private/Artisan/Admin
const updateOrderStatus = async (req, res) => {
  try {
    const { status, itemId, itemStatus, trackingUpdate } = req.body;

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ 
        success: false, 
        message: 'Order not found' 
      });
    }

    // Update overall order status
    if (status) {
      order.status = status;
    }

    // Update individual item status
    if (itemId && itemStatus) {
      const item = order.items.id(itemId);
      if (item) {
        item.itemStatus = itemStatus;
      }
    }

    await order.save();

    // Update delivery tracking
    if (trackingUpdate) {
      const tracking = await DeliveryTracking.findOne({ orderId: order._id });
      if (tracking) {
        tracking.currentStatus = trackingUpdate.status;
        tracking.currentLocation = trackingUpdate.location;
        tracking.trackingEvents.push({
          eventType: trackingUpdate.eventType,
          description: trackingUpdate.description,
          location: trackingUpdate.location
        });
        await tracking.save();
      }
    }

    res.json({
      success: true,
      data: order
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// @desc    Get artisan orders
// @route   GET /api/orders/artisan
// @access  Private/Artisan
const getArtisanOrders = async (req, res) => {
  try {
    const Artisan = require('../models/Artisan');
    const artisan = await Artisan.findOne({ userId: req.user._id });

    const orders = await Order.find({ 'items.artisanId': artisan._id })
      .sort('-createdAt')
      .populate('customerId', 'fullName email')
      .populate('items.productId', 'name images');

    res.json({
      success: true,
      data: orders
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

module.exports = {
  createOrder,
  getOrders,
  getOrder,
  updateOrderStatus,
  getArtisanOrders
};