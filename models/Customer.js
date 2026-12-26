const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: String,
    password: { type: String, required: true },
    identity_document: String,
    validation_status: {
      type: String,
      enum: ['pending', 'validated', 'rejected'],
      default: 'pending',
    },
    rejection_reason: String,
    terms_accepted_at: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Customer', customerSchema);