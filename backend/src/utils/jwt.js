const jwt = require('jsonwebtoken');

function signJwt(userId) {
  const payload = { id: userId };
  const secret = process.env.JWT_SECRET || 'dev_secret';
  const expiresIn = process.env.JWT_EXPIRES_IN || '7d';
  return jwt.sign(payload, secret, { expiresIn });
}

module.exports = { signJwt };


