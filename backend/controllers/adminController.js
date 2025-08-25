const db = require('../config/db');
const bcrypt = require('bcryptjs');

// @desc    Get dashboard stats for Admin
// Each function must be exported like this: exports.functionName = ...
exports.getDashboard = async (req, res) => {
  try {
    const [[{ totalUsers }]] = await db.query('SELECT COUNT(*) as totalUsers FROM users');
    const [[{ totalStores }]] = await db.query('SELECT COUNT(*) as totalStores FROM stores');
    const [[{ totalRatings }]] = await db.query('SELECT COUNT(*) as totalRatings FROM ratings');
    res.json({ totalUsers, totalStores, totalRatings });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get all users for Admin
exports.getUsers = async (req, res) => {
  try {
    const [users] = await db.query('SELECT id, name, email, address, role FROM users');
    res.json(users);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get all stores for Admin
exports.getStores = async (req, res) => {
  try {
    const [stores] = await db.query(`
      SELECT 
        s.id, s.name, s.email, s.address, 
        COALESCE(AVG(r.rating_value), 0) as averageRating
      FROM stores s
      LEFT JOIN ratings r ON s.id = r.store_id
      GROUP BY s.id
    `);
    res.json(stores);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Create a new user as Admin
exports.createUser = async (req, res) => {
  const { name, email, password, address, role } = req.body;
  if (!name || !email || !password || !role) {
    return res.status(400).json({ msg: 'Please enter all required fields' });
  }
  try {
    let [users] = await db.query('SELECT email FROM users WHERE email = ?', [email]);
    if (users.length > 0) {
      return res.status(400).json({ msg: 'User with this email already exists' });
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const newUser = { name, email, password: hashedPassword, address, role };
    await db.query('INSERT INTO users SET ?', newUser);
    res.status(201).json({ msg: 'User created successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Create a new store as Admin
exports.createStore = async (req, res) => {
  const { name, email, address } = req.body;
  if (!name || !email || !address) {
    return res.status(400).json({ msg: 'Please enter all fields' });
  }
  try {
    let [stores] = await db.query('SELECT email FROM stores WHERE email = ?', [email]);
    if (stores.length > 0) {
      return res.status(400).json({ msg: 'Store with this email already exists' });
    }
    const newStore = { name, email, address };
    await db.query('INSERT INTO stores SET ?', newStore);
    res.status(201).json({ msg: 'Store created successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};