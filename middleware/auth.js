const jwt = require('jsonwebtoken');

module.exports = (role) => (req, res, next) => {
  const token = (req.headers.authorization || '').replace('Bearer ', '');
  if (!token) return res.status(401).json({ message: 'Login required' });
  try {
    const data = jwt.verify(token, process.env.JWT_SECRET);
    if (role && data.role !== role) {
      return res.status(403).json({ message: 'Not allowed' });
    }
    req.user = data;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Invalid token' });
  }
};