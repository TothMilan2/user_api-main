const {DataTypes} = require('sequelize');
const sequelize = require('../db/sequelize');

const UserRole = sequelize.define('UserRole', {
    userId: {type: DataTypes.INTEGER.UNSIGNED, primaryKey:true},
    roleId: {type: DataTypes.INTEGER.UNSIGNED, primaryKey:true}
}, 
{
    tableName: 'user_roles',
    timestamps: true
});

module.exports = UserRole;
