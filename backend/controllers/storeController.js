const { validationResult } = require('express-validator');
const db = require('../config/db');

// @desc    Get all stores, including average rating and the current user's rating
// @access  Private (for any logged-in user)
exports.getAllStores = async (req, res) => {
  const userId = req.user.id; // Get user ID from the auth middleware

  try {
    // This single, more efficient query joins the tables to get all data at once
    const query = `
      SELECT 
        s.id, 
        s.name, 
        s.address, 
        s.email,
        -- Calculate the overall average rating for the store
        (SELECT AVG(r2.rating_value) FROM ratings r2 WHERE r2.store_id = s.id) as averageRating,
        -- Get the specific rating given by the currently logged-in user
        r.rating_value as userRating
      FROM stores s
      LEFT JOIN ratings r ON s.id = r.store_id AND r.user_id = ?
      GROUP BY s.id
    `;
    
    const [stores] = await db.query(query, [userId]);
    res.json(stores);

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Submit or update a rating for a store
// @access  Private
exports.submitRating = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { rating } = req.body;
  const storeId = req.params.id;
  const userId = req.user.id;

  try {
    // This clever SQL statement inserts a new rating. If the user has already
    // rated this store, it updates their existing rating instead.
    const sql = `
      INSERT INTO ratings (user_id, store_id, rating_value)
      VALUES (?, ?, ?)
      ON DUPLICATE KEY UPDATE rating_value = ?
    `;
    await db.query(sql, [userId, storeId, rating, rating]);

    res.json({ msg: 'Rating submitted successfully' });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};
// ... (keep the existing getAllStores and submitRating functions) ...

// @desc    Get a single store by its ID
// @access  Private
exports.getStoreById = async (req, res) => {
  const userId = req.user.id;
  const storeId = req.params.id;

  try {
    const query = `
      SELECT 
        s.id, s.name, s.address, s.email,
        (SELECT AVG(r2.rating_value) FROM ratings r2 WHERE r2.store_id = s.id) as averageRating,
        r.rating_value as userRating
      FROM stores s
      LEFT JOIN ratings r ON s.id = r.store_id AND r.user_id = ?
      WHERE s.id = ?
      GROUP BY s.id
    `;
    
    const [stores] = await db.query(query, [userId, storeId]);

    if (stores.length === 0) {
      return res.status(404).json({ msg: 'Store not found' });
    }

    res.json(stores[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};