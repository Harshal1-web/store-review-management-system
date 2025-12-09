const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User } = require('../models');

// Validations
const nameCheck = body('name').isLength({ min: 20, max: 60 });
const emailCheck = body('email').isEmail();
const addressCheck = body('address').isLength({ max: 400 });
const passCheck = body('password')
  .isLength({ min: 8, max: 16 })
  .matches(/[A-Z]/)
  .matches(/[^A-Za-z0-9]/);

// Signup
router.post('/signup', [nameCheck, emailCheck, addressCheck, passCheck], async (req,res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { name, email, address, password } = req.body;

  const existing = await User.findOne({ where: { email }});
  if (existing) return res.status(400).json({ message: 'Email already exists' });

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, address, passwordHash, role: 'NORMAL_USER' });

  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, user });
});

// Login
router.post('/login', async (req,res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ where:{ email } });
  if (!user) return res.status(400).json({ message:'Invalid credentials' });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(400).json({ message:'Invalid credentials' });

  const token = jwt.sign({ id:user.id }, process.env.JWT_SECRET);
  res.json({ token, user });
});

module.exports = router;
