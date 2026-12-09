const {Role} = require('../models');

module.exports = {
    findAll(){
        return Role.findAll({order: [['id', 'ASC']]});

    },
    findByNames(names){
        return Role.findAll({where: {name: names}});
    },

}