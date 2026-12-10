const roleService = require('../services/role.service');

module.exports = {
    list: async (req, res) => {
            res.json(await roleService.getAll());
    }
}