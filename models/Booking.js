const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    property_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Property', required: true },
    customer_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
    status: { type: String, enum: ['pending', 'confirmed', 'cancelled'], default: 'pending' },
    move_in_date: Date,
    deposit_amount: Number,
    terms_accepted_at: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);