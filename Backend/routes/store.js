const express = require('express');
const router = express.Router();
const { Store, Rating } = require('../models');
const { Op, fn, col } = require('sequelize');

// List stores
router.get('/stores', async (req,res)=>{
  const { name, address } = req.query;

  const where = {};
  if (name) where.name = { [Op.iLike]: `%${name}%` };
  if (address) where.address = { [Op.iLike]: `%${address}%` };

  const stores = await Store.findAll({ where });

  const result = [];
  for (let s of stores) {
    const avg = await Rating.findOne({
      where:{ store_id: s.id },
      attributes:[[fn('AVG', col('rating')),'avgRating']]
    });

    const userRating = await Rating.findOne({
      where:{ store_id:s.id, user_id:req.user.id }
    });

    result.push({
      id:s.id,
      name:s.name,
      address:s.address,
      overallRating: avg ? parseFloat(avg.get('avgRating')):0,
      userRating: userRating ? userRating.rating : null
    });
  }

  res.json(result);
});

// Submit rating
router.post('/stores/:id/rating', async (req,res)=>{
  const { rating, comment } = req.body;

  const r = parseInt(rating);
  if (!r || r<1 || r>5) return res.status(400).json({ message:'Rating must be 1-5' });

  const existing = await Rating.findOne({
    where:{ store_id:req.params.id, user_id:req.user.id }
  });

  if (existing) {
    existing.rating = r;
    existing.comment = comment;
    await existing.save();
  } else {
    await Rating.create({
      store_id:req.params.id,
      user_id:req.user.id,
      rating:r,
      comment
    });
  }

  res.json({ success:true });
});

module.exports = router;
