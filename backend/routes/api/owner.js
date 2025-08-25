const express = require('express');
const router = express.Router();

// Correctly import the specific function and middleware
const { getOwnerDashboard } = require('../../controllers/ownerController');
const { auth, isOwner } = require('../../middleware/authMiddleware');

// @route   GET api/owner/dashboard
// @desc    Get dashboard data for the logged-in owner
// @access  Private, Store Owner
router.get('/dashboard', [auth, isOwner], getOwnerDashboard);

module.exports = router;