const roleRepository = require('../repositories/role.repository');

module.exports = {
    getAll(){
        return roleRepository.findAll(); 
    }
}