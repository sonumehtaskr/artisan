
// models/DeliveryTracking.js
const mongoose = require('mongoose');
const deliveryTrackingSchema = new mongoose.Schema({
  orderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true,
    unique: true
  },
  trackingNumber: String,
  courierService: String,
  currentStatus: String,
  currentLocation: String,
  estimatedDelivery: Date,
  actualDelivery: Date,
  trackingEvents: [{
    eventType: { type: String, required: true },
    description: String,
    location: String,
    eventTime: { type: Date, default: Date.now }
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('DeliveryTracking', deliveryTrackingSchema);
