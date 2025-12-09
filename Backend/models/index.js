const { Sequelize, DataTypes } = require('sequelize');

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: process.env.DB_DIALECT || 'postgres',
  logging: false,
});

const User = sequelize.define('User', {
  name: DataTypes.STRING(60),
  email: { type: DataTypes.STRING, unique: true },
  passwordHash: DataTypes.STRING,
  address: DataTypes.STRING(400),
  role: { type: DataTypes.STRING(20), defaultValue: 'NORMAL_USER' }
}, { tableName: 'users', underscored: true });

const Store = sequelize.define('Store', {
  name: DataTypes.STRING,
  email: DataTypes.STRING,
  address: DataTypes.STRING(400)
}, { tableName: 'stores', underscored: true });

const Rating = sequelize.define('Rating', {
  rating: DataTypes.INTEGER,
  comment: DataTypes.TEXT
}, { tableName: 'ratings', underscored: true });

User.hasMany(Store, { foreignKey: 'owner_id', as: 'stores' });
Store.belongsTo(User, { foreignKey: 'owner_id', as: 'owner' });

User.belongsToMany(Store, { through: Rating, foreignKey: 'user_id', otherKey: 'store_id' });
Store.belongsToMany(User, { through: Rating, foreignKey: 'store_id', otherKey: 'user_id' });

Rating.belongsTo(User, { foreignKey: 'user_id' });
Rating.belongsTo(Store, { foreignKey: 'store_id' });

module.exports = { sequelize, User, Store, Rating };
