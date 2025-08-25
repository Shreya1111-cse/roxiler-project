const express = require('express');
const router = express.Router();
const { check } = require('express-validator');

// Corrected paths to go up two levels
const { signup, login, updatePassword } = require('../../controllers/authController');
const { auth } = require('../../middleware/authMiddleware');

// @route   POST api/auth/signup
// @desc    Register a normal user
router.post('/signup', [
    check('name', 'Name is required and must be at least 20 characters').isLength({ min: 20 }),
    check('email', 'Please include a valid email').isEmail(),
    check('password', 'Password must be 8-16 characters with an uppercase letter and a special character').matches(/^(?=.*[A-Z])(?=.*[!@#$&*]).{8,16}$/),
    check('address', 'Address must be less than 400 characters').isLength({ max: 400 })
], signup);

// @route   POST api/auth/login
// @desc    Authenticate user & get token
router.post('/login', [
    check('email', 'Please include a valid email').isEmail(),
    check('password', 'Password is required').exists()
], login);

// @route   PUT api/auth/password
// @desc    Update user password
router.put('/password', [auth, [
    check('password', 'Password must be 8-16 characters with an uppercase letter and a special character').matches(/^(?=.*[A-Z])(?=.*[!@#$&*]).{8,16}$/)
]], updatePassword);

module.exports = router;