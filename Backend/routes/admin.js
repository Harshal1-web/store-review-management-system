const express = require('express');
const router = express.Router();
const { requireRole } = require('../middleware/auth');
const { User, Store, Rating, sequelize } = require('../models');
const { Op } = require('sequelize');
const { body, validationResult } = require('express-validator');

// Allow only admin
router.use(requireRole(['SYSTEM_ADMIN']));

// Create user
router.post('/users', [
  body('name').isLength({ min:20, max:60 }),
  body('email').isEmail(),
  body('password').isLength({ min:8, max:16 }).matches(/[A-Z]/).matches(/[^A-Za-z0-9]/),
  body('role').isIn(['SYSTEM_ADMIN','NORMAL_USER','STORE_OWNER'])
], async (req,res)=>{
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json(errors.array());

  const bcrypt = require('bcrypt');
  const { name,email,password,address,role } = req.body;

  const passwordHash = await bcrypt.hash(password,10);
  const user = await User.create({ name,email,passwordHash,address,role });

  res.json(user);
});

// Create store
router.post('/stores', async (req,res)=>{
  const { name, email, address, ownerId } = req.body;
  const store = await Store.create({ name, email, address, owner_id: ownerId });
  res.json(store);
});

// Dashboard
router.get('/dashboard', async (req,res)=>{
  res.json({
    users: await User.count(),
    stores: await Store.count(),
    ratings: await Rating.count()
  });
});

// List users with filters
router.get('/users', async (req,res) => {
  const { name, email, address, role, page=1, limit=20 } = req.query;

  const where = {};
  if (name) where.name = { [Op.iLike]: `%${name}%` };
  if (email) where.email = { [Op.iLike]: `%${email}%` };
  if (address) where.address = { [Op.iLike]: `%${address}%` };
  if (role) where.role = role;

  const users = await User.findAndCountAll({
    where,
    offset: (page-1)*limit,
    limit: parseInt(limit)
  });

  res.json(users);
});

// List stores
router.get('/stores', async (req,res)=>{
  const { name, address, page=1, limit=20 } = req.query;

  const where = {};
  if (name) where.name = { [Op.iLike]: `%${name}%` };
  if (address) where.address = { [Op.iLike]: `%${address}%` };

  const stores = await Store.findAndCountAll({
    where,
    limit: parseInt(limit),
    offset: (page-1)*limit,
    include: [{ model:User, as:'owner' }]
  });

  res.json(stores);
});

module.exports = router;
