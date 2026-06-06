import express from 'express';
import { body } from 'express-validator';
import { addBookmark, getBookmarks, deleteBookmark } from '../controllers/bookmarkController.js';

const router = express.Router();

router.post(
  '/',
  [
    body('userId')
      .trim()
      .notEmpty()
      .withMessage('User ID is required')
      .isMongoId()
      .withMessage('Invalid User ID format'),
    body('articleId')
      .trim()
      .notEmpty()
      .withMessage('Article ID is required')
      .isMongoId()
      .withMessage('Invalid Article ID format')
  ],
  addBookmark
);

router.get('/', getBookmarks);
router.delete('/:id', deleteBookmark);

export default router;
