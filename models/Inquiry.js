const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema(
  {
    property_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Property', required: true },
    customer_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
    message: { type: String, required: true },
    visit_date_time: Date,
    status: { type: String, enum: ['pending', 'replied', 'closed'], default: 'pending' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Inquiry', inquirySchema);