const express = require('express')
const router = express.Router();

const userAuth = require('../Controller/auth.controller')
router.post('/register', userAuth.registerUser)
router.post('/login', userAuth.loginuser)

module.exports = router