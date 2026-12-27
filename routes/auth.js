const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Owner = require('../models/Owner');
const Customer = require('../models/Customer');
const Admin = require('../models/Admin');

const router = express.Router();
const models = { owner: Owner, customer: Customer, admin: Admin };

function makeToken(user, role) {
  return jwt.sign({ id: user._id, role }, process.env.JWT_SECRET, { expiresIn: '7d' });
}

async function register(Model, role, req, res) {
  try {
    const { name, email, phone, password, terms_accepted } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required' });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }
    if (!terms_accepted) {
      return res.status(400).json({ message: 'You must accept the terms and conditions' });
    }
    const exists = await Model.findOne({ email });
    if (exists) {
      return res.status(409).json({ message: 'This email is already registered' });
    }
    const hashed = await bcrypt.hash(password, 10);
    const user = await Model.create({
      name,
      email,
      phone,
      password: hashed,
      terms_accepted_at: new Date(),
    });
    res.status(201).json({
      message: 'Registered successfully',
      token: makeToken(user, role),
      user: { id: user._id, name: user.name, email: user.email, role },
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
}

router.post('/register/owner', (req, res) => register(Owner, 'owner', req, res));
router.post('/register/customer', (req, res) => register(Customer, 'customer', req, res));

router.post('/login', async (req, res) => {
  try {
    const { email, password, role } = req.body;
    const Model = models[role];
    if (!Model) {
      return res.status(400).json({ message: 'Role must be owner, customer or admin' });
    }
    const user = await Model.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    res.json({
      message: 'Login successful',
      token: makeToken(user, role),
      user: { id: user._id, name: user.name, email: user.email, role },
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;