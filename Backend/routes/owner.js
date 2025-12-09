const express = require('express');
const router = express.Router();
const { requireRole } = require('../middleware/auth');
const { Store, Rating, User, sequelize } = require('../models');
const { fn, col } = require('sequelize');

router.use(requireRole(['STORE_OWNER']));

router.get('/stores/:id/ratings', async (req,res)=>{
  const store = await Store.findByPk(req.params.id);
  if (!store) return res.status(404).json({ message:'Not found' });

  if (store.owner_id !== req.user.id)
    return res.status(403).json({ message:'Forbidden' });

  const ratings = await Rating.findAll({
    where:{ store_id:store.id },
    include:[{ model:User }]
  });

  res.json(ratings);
});

module.exports = router;
