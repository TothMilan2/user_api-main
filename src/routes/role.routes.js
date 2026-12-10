const router = require('express').Router();
const roleController = require('../controllers/role.controller');
const {authenticate, authorize} = require('../mw/auth.mw');

router.use(authenticate);
router.get('/', authorize('admin'), roleController.list);

module.exports = router;