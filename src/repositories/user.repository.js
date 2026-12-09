
const {sequelize,User,Role} = require('../models');

const ROLES = {
    model: Role,
    as: 'roles',
    attributes: ['id', 'name'],
    through: {attributes: []},

}

const ORDER = [['id', 'ASC'], [{model: Role, as : 'roles'}, 'id', 'ASC']];

module.exports = {

    findAll(){
        return User.findAll({include: ROLES, order: ORDER});
    },
    findById(id, options={}){
        return User.findByPk(id, {include: ROLES, order: ORDER, ...options});
    },
    findByEmail(email){
        return User.findOne({where: {email}})
    },
    findByEmailWithPassword(email){
        return User.scope('withPassword').findOne({where: {email}});
    },
    create(data,roleNames){
        return sequelize.transaction(async (t) => {
            const user = await User.create(data, {transaction: t});
            const roles = await Role.findAll({where: {name: roleNames}, transaction: t});
            await user.setRoles(roles, {transaction: t});
            return this.findById(user.id, {transaction: t});  
        })
        
    },
    async update(id, data){
        const [count] = await User.update(data, {where: {id}});   // update
        return count === 0 ? null : this.findById(id);  // eredmény amit küldünk.
   },
   async remove(id){
        return (await User.destroy({where: {id}})) > 0; 
   },

   setRoles(id, roleNames){
        return sequelize.transaction(async (t) => {
            const user = await User.findByPk(id, {transaction: t});
            if(!user) return null;
            const roles = await Role.findAll({where: {name: roleNames}, transaction: t});
            await user.setRoles(roles, {transaction: t});
            return this.findById(id, {transaction: t});
        })
   }
};