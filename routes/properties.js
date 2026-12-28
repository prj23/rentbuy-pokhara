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
// Search and filter properties (public, approved only)
router.get('/', async (req, res) => {
  try {
    const { listing_type, property_type, location, min_price, max_price, rooms, sort } = req.query;
    const filter = { approval_status: 'approved' };

    if (listing_type) filter.listing_type = listing_type;
    if (property_type) filter.property_type = property_type;
    if (rooms) filter.rooms = Number(rooms);
    if (location) {
      const safe = location.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.location = new RegExp(safe, 'i');
    }
    if (min_price || max_price) {
      filter.price = {};
      if (min_price) filter.price.$gte = Number(min_price);
      if (max_price) filter.price.$lte = Number(max_price);
    }

    const sorts = { price_low: { price: 1 }, price_high: { price: -1 }, popular: { views: -1 } };
    const properties = await Property.find(filter).sort(sorts[sort] || { createdAt: -1 });

    res.json({ count: properties.length, properties });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
module.exports = router;