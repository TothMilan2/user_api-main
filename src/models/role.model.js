const {DataTypes} = require('sequelize');
const sequelize = require('../db/sequelize');

const Role = sequelize.define('Role', {
    id: {type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey:true},
    name: {type: DataTypes.STRING(50), allowNull: false, unique: true}

}, {tableName: 'roles',
    timestamps: false
});

module.exports = Role;
