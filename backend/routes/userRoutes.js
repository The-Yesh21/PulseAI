import express from 'express';
import { body } from 'express-validator';
import { registerUser } from '../controllers/userController.js';

const router = express.Router();

router.post(
  '/',
  [
    body('username')
      .trim()
      .notEmpty()
      .withMessage('Username is required')
      .isLength({ min: 3 })
      .withMessage('Username must be at least 3 characters long'),
    body('email')
      .trim()
      .notEmpty()
      .withMessage('Email is required')
      .isEmail()
      .withMessage('Please include a valid email address')
  ],
  registerUser
);

export default router;
