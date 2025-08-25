const express = require('express');
const router = express.Router();

// Corrected paths to go up two levels
const { getDashboard, getUsers, getStores, createUser, createStore } = require('../../controllers/adminController');
const { auth, isAdmin } = require('../../middleware/authMiddleware');

router.get('/dashboard', [auth, isAdmin], getDashboard);
router.get('/users', [auth, isAdmin], getUsers);
router.get('/stores', [auth, isAdmin], getStores);
router.post('/users', [auth, isAdmin], createUser);
router.post('/stores', [auth, isAdmin], createStore);

module.exports = router;