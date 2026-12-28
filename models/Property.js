const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema(
  {
    owner_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Owner', required: true },
    title: { type: String, required: true },
        description: String,
    deposit_amount: Number,
    images: [String],
    listing_type: { type: String, enum: ['rent', 'sale'], required: true },
    property_type: { type: String, enum: ['room', 'flat', 'house', 'land'], required: true },
    price: { type: Number, required: true },
    location: String,
    map_location: { lat: Number, lng: Number },
    rooms: Number,
    amenities: [String],
    nearby_facilities: [String],
    availability: { type: Boolean, default: true },
    approval_status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
    rejection_reason: String,
    views: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Property', propertySchema);