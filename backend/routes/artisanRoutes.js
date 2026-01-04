
// routes/artisanRoutes.js
const express = require('express');
const router = express.Router();
const {
  getArtisans,
  getArtisan,
  updateArtisanProfile,
  getArtisanProducts
} = require('../controllers/artisanController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/', getArtisans);
router.get('/:id', getArtisan);
router.get('/:id/products', getArtisanProducts);
router.put('/profile', protect, authorize('artisan'), updateArtisanProfile);

module.exports = router;
