import Bookmark from '../models/Bookmark.js';
import { validationResult } from 'express-validator';

// @desc    Bookmark an article
// @route   POST /api/bookmarks
// @access  Public
export const addBookmark = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  const { userId, articleId } = req.body;

  try {
    // Check if already bookmarked
    const existingBookmark = await Bookmark.findOne({ userId, articleId });
    if (existingBookmark) {
      return res.status(200).json({
        success: true,
        message: 'Article is already bookmarked',
        data: existingBookmark
      });
    }

    const bookmark = await Bookmark.create({
      userId,
      articleId
    });

    // Populate the article data before returning
    await bookmark.populate('articleId');

    res.status(201).json({
      success: true,
      message: 'Article bookmarked successfully',
      data: bookmark
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get bookmarks for a user
// @route   GET /api/bookmarks
// @access  Public
export const getBookmarks = async (req, res, next) => {
  try {
    const { userId } = req.query;

    if (!userId) {
      res.status(400);
      throw new Error('User ID is required to fetch bookmarks');
    }

    // Prevent Mongoose CastError by validating ObjectId format
    if (!/^[0-9a-fA-F]{24}$/.test(userId)) {
      return res.status(200).json({
        success: true,
        count: 0,
        data: []
      });
    }

    const bookmarks = await Bookmark.find({ userId })
      .populate('articleId')
      .sort({ createdAt: -1 });

    // Filter out bookmarks where the article might have been deleted
    const activeBookmarks = bookmarks.filter(b => b.articleId !== null);

    res.status(200).json({
      success: true,
      count: activeBookmarks.length,
      data: activeBookmarks
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Remove an article bookmark
// @route   DELETE /api/bookmarks/:id
// @access  Public
export const deleteBookmark = async (req, res, next) => {
  try {
    const bookmark = await Bookmark.findById(req.params.id);

    if (!bookmark) {
      res.status(404);
      throw new Error(`Bookmark not found with id of ${req.params.id}`);
    }

    await bookmark.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Bookmark removed successfully'
    });
  } catch (error) {
    next(error);
  }
};
