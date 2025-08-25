const express = require('express');
const router = express.Router();
const { check } = require('express-validator');
const { getAllStores, submitRating,getStoreById } = require('../../controllers/storeController');
const { auth } = require('../../middleware/authMiddleware');

// @route   GET api/stores
// @desc    Get all stores for the logged-in user
// @access  Private
router.get('/', auth, getAllStores);

// @route   POST api/stores/:id/rate
// @desc    Submit or update a rating for a store
// @access  Private
router.post('/:id/rate', [
  auth,
  check('rating', 'Rating must be a number between 1 and 5').isInt({ min: 1, max: 5 })
], submitRating);

router.get('/:id', auth, getStoreById);
module.exports = router;