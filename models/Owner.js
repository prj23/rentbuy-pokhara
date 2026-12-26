const mongoose = require('mongoose');

const ownerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: String,
    password: { type: String, required: true },
    identity_document: String,
    ownership_proof: String,
    verification_status: {
      type: String,
      enum: ['pending', 'verified', 'rejected'],
      default: 'pending',
    },
    rejection_reason: String,
    terms_accepted_at: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Owner', ownerSchema);