
// models/Product.js
const mongoose = require('mongoose');
const productSchema = new mongoose.Schema({
  artisanId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Artisan',
    required: true
  },
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  craftStory: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  stockQuantity: {
    type: Number,
    required: true,
    default: 0,
    min: 0
  },
  images: [{
    url: { type: String, required: true },
    isPrimary: { type: Boolean, default: false },
    displayOrder: { type: Number, default: 0 }
  }],
  specifications: {
    primaryMaterial: String,
    dimensions: String,
    weight: Number,
    color: String
  },
  isCustomizable: {
    type: Boolean,
    default: false
  },
  productionTimeDays: {
    type: Number,
    default: 7
  },
  isActive: {
    type: Boolean,
    default: true
  },
  avgRating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  reviewCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Index for search
productSchema.index({ name: 'text', description: 'text', craftStory: 'text' });

module.exports = mongoose.model('Product', productSchema);
