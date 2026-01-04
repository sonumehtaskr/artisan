
// routes/uploadRoutes.js
const express = require('express');
const router = express.Router();
const upload = require('../middleware/uploadMiddleware');
const { uploadImage, uploadMultipleImages } = require('../controllers/uploadController');
const { protect } = require('../middleware/authMiddleware');

router.post('/single', protect, upload.single('image'), uploadImage);
router.post('/multiple', protect, upload.array('images', 5), uploadMultipleImages);

module.exports = router;
