const sequelize = require('../db/sequelize');
const User = require('./user.model');
const Role = require('./role.model');
const UserRole = require('./userRole.model');

//N:M kapcsolat --   // törlésnél vagy updatnél belongsToMany -> CASCADE
User.belongsToMany(Role, {through: UserRole, foreignKey: 'userId', otherKey:'roleId', as: 'roles'})
Role.belongsToMany(User, {through: UserRole, foreignKey: 'roleId', otherKey:'userId', as: 'users'})

module.exports = {sequelize, User, Role, UserRole};


