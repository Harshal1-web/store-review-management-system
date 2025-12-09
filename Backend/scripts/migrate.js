const { sequelize, User, Store } = require('../models');
const bcrypt = require('bcrypt');

(async ()=>{
  await sequelize.sync({ force:true });

  const adminHash = await bcrypt.hash('Admin@1234',10);
  await User.create({
    name:'System Administrator Default Name 12345',
    email:'admin@example.com',
    passwordHash:adminHash,
    role:'SYSTEM_ADMIN'
  });

  const ownerHash = await bcrypt.hash('Owner@1234',10);
  const owner = await User.create({
    name:'Store Owner Default Long Name 1234567',
    email:'owner@example.com',
    passwordHash:ownerHash,
    role:'STORE_OWNER'
  });

  await Store.create({
    name:'Cafe Blue',
    email:'cafe@blue.com',
    address:'12 Market St',
    owner_id: owner.id
  });

  console.log("DB synced.");
  process.exit(0);
})();
