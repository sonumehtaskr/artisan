
// routes/orderRoutes.js
const express = require('express');
const router = express.Router();
const {
  createOrder,
  getOrders,
  getOrder,
  updateOrderStatus,
  getArtisanOrders
} = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect); // All order routes are protected

router.route('/')
  .post(createOrder)
  .get(getOrders);

router.get('/artisan', authorize('artisan'), getArtisanOrders);

router.route('/:id')
  .get(getOrder)
  .put(authorize('artisan', 'admin'), updateOrderStatus);

module.exports = router;
