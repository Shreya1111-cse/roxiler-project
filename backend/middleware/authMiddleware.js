const jwt = require('jsonwebtoken');

exports.auth = (req, res, next) => {
  const token = req.header('x-auth-token');
  if (!token) {
    return res.status(401).json({ msg: 'No token, authorization denied' });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.user;
    next();
  } catch (err) {
    res.status(401).json({ msg: 'Token is not valid' });
  }
};

exports.isAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'System Administrator') {
    next();
  } else {
    res.status(403).json({ msg: 'Access denied. Admin role required.' });
  }
};

// NEW FUNCTION to check for Store Owner role
exports.isOwner = (req, res, next) => {
  if (req.user && (req.user.role === 'Store Owner' || req.user.role === 'System Administrator')) {
    // We allow Admins to access owner routes as well for testing
    next();
  } else {
    res.status(403).json({ msg: 'Access denied. Store Owner role required.' });
  }
};