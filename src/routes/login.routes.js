const { Router } = require('express');
const router = Router();
const { login, logout } = require('../controllers/login.controller');

router.post('/', login);
router.post('/logout', logout);

module.exports = router;