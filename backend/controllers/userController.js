import createError from 'http-errors';
import User from '../models/user.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

//getAll
export const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find();
    res.json({
      success: true,
      message: 'Users list retrieved successfully.',
      data: users,
    });
  } catch (err) {
    next(err);
  }
};

//getById
export const getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return next(createError(404, 'User not found.'));
    res.json({
      success: true,
      message: 'User retrieved successfully.',
      data: user,
    });
  } catch (err) {
    next(err);
  }
};

 //add
export const addUser = async (req, res, next) => {
  try {
    const { firstname, lastname, email, password } = req.body;

    if (
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      !email.trim() ||
      !password.trim()
    ) {
      return next(createError(400, 'Email and password are required.'));
    }

    if (password.length < 8 || Buffer.byteLength(password, 'utf8') > 72) {
      return next(createError(400, 'Password must be at least 8 characters and at most 72 bytes.'));
    }

    const existingUser = await User.findOne({
      email: email.trim().toLowerCase(),
    });

    if (existingUser) {
      return next(createError(409, 'Email already registered.'));
    }

    const user = await User.create({
      firstname,
      lastname,
      email,
      password,
      created: Date.now(),
      updated: Date.now(),
    });

    res.status(201).json({
      success: true,
      message: 'User added successfully.',
      data: user,
    });
  } catch (err) {
    if (err.code === 11000) {
      return next(createError(409, 'Email already registered.'));
    }
    next(err);
  }
};



//update
export const updateUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id)
      .select('+password');

    if (!user) {
      return next(createError(404, 'User not found.'));
    }

    const { firstname, lastname, email, password } = req.body;

    if (firstname !== undefined) {
      user.firstname = firstname;
    }

    if (lastname !== undefined) {
      user.lastname = lastname;
    }

    if (email !== undefined) {
      if (typeof email !== 'string' || !email.trim()) {
        return next(createError(400, 'Invalid email.'));
      }
      user.email = email;
    }

    if (password !== undefined && password !== '') {
      if (
        typeof password !== 'string' ||
        !password.trim() ||
        password.length < 8 ||
        Buffer.byteLength(password, 'utf8') > 72
      ) {
        return next(createError(400, 'Invalid password.'));
      }

      user.password = password;
    }

    user.updated = Date.now();

    await user.save();

    res.json({
      success: true,
      message: 'User updated successfully.',
    });
  } catch (err) {
    if (err.code === 11000) {
      return next(createError(409, 'Email already registered.'));
    }
    next(err);
  }
};


//delete
export const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return next(createError(404, 'User not found.'));
    res.json({ success: true, message: 'User deleted successfully.' });
  } catch (err) {
    next(err);
  }
};


//signIn
export const signIn = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Validate incoming credentials
    if (
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      !email.trim() ||
      !password.trim()
    ) {
      return next(createError(400, 'Email and password are required.'));
    }

    // Find the user in MongoDB
    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    }).select('+password');

    if (!user) {
      return next(createError(401, 'Invalid email or password.'));
    }

    // Compare password against the stored hash
    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return next(createError(401, 'Invalid email or password.'));
    }

    // Generate authentication token
    const token = jwt.sign(
      { id: user._id.toString() },
      process.env.JWT_SECRET,
      { expiresIn: '1h', algorithm: 'HS256' }
    );

    // Return token to frontend
    res.status(200).json({
      success: true,
      message: 'Signed in successfully.',
      token,
      data: user,
    });

  } catch (err) {
    next(err);
  }
};
