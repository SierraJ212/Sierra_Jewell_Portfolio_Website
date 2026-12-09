
import jwt from 'jsonwebtoken';
import createError from 'http-errors';
import User from '../models/user.js';

export const requireAuth = async (req, res, next) => {
  const authorization = req.headers.authorization;

  // Check that a token was provided
  if (!authorization || !authorization.startsWith('Bearer ')) {
    return next(createError(401, 'Authentication required.'));
  }

  const token = authorization.split(' ')[1];

  try {
    // Verify the authentication token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET,
      { algorithms: ['HS256'] }
    );

    // Confirm the account still exists
    const user = await User.findById(decoded.id);

    if (!user) {
      return next(createError(401, 'User no longer exists.'));
    }

    // Attach authenticated user to the request
    req.user = decoded;

    // Continue to the controller
    next();

  } catch (err) {
    return next(createError(401, 'Invalid or expired token.'));
  }
};
