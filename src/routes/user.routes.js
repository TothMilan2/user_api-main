const router = require('express').Router();
const userController = require('../controllers/user.controller');
const {authenticate, authorize} = require('../mw/auth.mw'); // uj sor 20261202


router.use(authenticate); // uj sor 20261202

router.get('/',  authorize('admin') ,userController.list); // mod +auth(admin)
router.get('/:id', authorize('admin'), userController.get);  // mod +auth(admin)
router.post('/', authorize('admin'), userController.create);  // mod +auth(admin)
router.delete('/:id',authorize('admin'), userController.remove);  // mod +auth(admin)
router.put('/:id', userController.update);  // service-ben van az auth... ide nem kell
router.put('/:id/roles', authorize('admin'), userController.setRoles);   

module.exports = router;