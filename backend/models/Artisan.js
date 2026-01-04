
// models/Artisan.js
const mongoose = require('mongoose');
const artisanSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  brandName: {
    type: String,
    required: true,
    trim: true
  },
  story: {
    type: String,
    required: true
  },
  craftType: {
    type: String,
    required: true
  },
  location: {
    city: String,
    state: String,
    country: { type: String, default: 'India' }
  },
  profileImage: {
    type: String,
    default: ''
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  totalReviews: {
    type: Number,
    default: 0
  },
  verified: {
    type: Boolean,
    default: false
  },
  socialLinks: {
    instagram: String,
    facebook: String,
    website: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Artisan', artisanSchema);
