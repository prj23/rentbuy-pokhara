const express = require('express');
const Property = require('../models/Property');
const auth = require('../middleware/auth');

const router = express.Router();

// Add a property (owner only)
router.post('/', auth('owner'), async (req, res) => {
  try {
    const { title, listing_type, property_type, price } = req.body;
    if (!title || !listing_type || !property_type || !price) {
      return res.status(400).json({ message: 'Title, listing type, property type and price are required' });
    }
    const property = await Property.create({
      ...req.body,
      owner_id: req.user.id,
      approval_status: 'pending',
    });
    res.status(201).json({ message: 'Property submitted for approval', property });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;