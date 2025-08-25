const db = require('../config/db');

// @desc    Get dashboard data for the logged-in store owner
// @access  Private, Store Owner
exports.getOwnerDashboard = async (req, res) => {
  const ownerId = req.user.id;

  try {
    // Step 1: Find the stores owned by the logged-in user
    const [stores] = await db.query('SELECT id, name FROM stores WHERE owner_id = ?', [ownerId]);

    if (stores.length === 0) {
      return res.json({ stores: [] }); // Send back an empty array if no stores are owned
    }

    // Prepare to fetch ratings for all owned stores
    const dashboardData = [];
    for (const store of stores) {
      const storeId = store.id;
      const storeName = store.name;

      // Step 2: Get average rating and total ratings for the store
      const [ratingResult] = await db.query(
        'SELECT AVG(rating_value) as averageRating, COUNT(*) as totalRatings FROM ratings WHERE store_id = ?',
        [storeId]
      );
      const { averageRating, totalRatings } = ratingResult[0];

      // Step 3: Get the list of users who have rated this store
      const [raters] = await db.query(`
        SELECT u.name, u.email, r.rating_value
        FROM users u
        JOIN ratings r ON u.id = r.user_id
        WHERE r.store_id = ?
      `, [storeId]);
      
      dashboardData.push({
        storeId,
        storeName,
        averageRating: averageRating || 0,
        totalRatings: totalRatings || 0,
        usersWhoRated: raters,
      });
    }

    res.json({ stores: dashboardData });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};