import User from '../models/User.js';
import { validationResult } from 'express-validator';

// @desc    Register a new user or login existing user
// @route   POST /api/users
// @access  Public
export const registerUser = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  const { username, email } = req.body;

  try {
    // Check if user exists by email
    let user = await User.findOne({ email });

    if (user) {
      // If user exists but username is different, we can just return the existing user (act as login)
      return res.status(200).json({
        success: true,
        message: 'User logged in successfully',
        data: user
      });
    }

    // Check if username is taken
    const usernameExists = await User.findOne({ username });
    if (usernameExists) {
      res.status(400);
      throw new Error('Username is already taken');
    }

    // Create user
    user = await User.create({
      username,
      email
    });

    res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: user
    });
  } catch (error) {
    next(error);
  }
};
