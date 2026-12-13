const express = require('express')
const authController = require('../controllers/auth.controller')

const router = express.Router();

router.post('/register',authController.registerUser)
router.get('/get-profile',authController.getUser)

module.exports = router;