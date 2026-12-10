const router = require('express').Router();

router.use('/auth', require('./auth.routes'));  // új sor 20261202
router.use('/users', require('./user.routes'));
router.use('/roles', require('./role.routes'));  
// bővítés ha új entitást hozunk létre (pl termék, rendelés, etc)

module.exports = router;