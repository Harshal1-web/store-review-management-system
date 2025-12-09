require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { sequelize } = require('./models');

const authRoutes = require('./routes/auth');
const adminRoutes = require('./routes/admin');
const storeRoutes = require('./routes/store');
const ownerRoutes = require('./routes/owner');
const { authenticate } = require('./middleware/auth');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Open routes
app.use('/api/auth', authRoutes);

// Protected routes
app.use('/api/admin', authenticate, adminRoutes);
app.use('/api', authenticate, storeRoutes);
app.use('/api/owner', authenticate, ownerRoutes);

const PORT = process.env.PORT || 4000;
sequelize.authenticate()
  .then(()=> console.log('DB connected'))
  .catch(e => console.error('Error connecting DB', e));

app.listen(PORT, ()=> console.log(`Server running on ${PORT}`));
