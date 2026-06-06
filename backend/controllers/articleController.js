import Article from '../models/Article.js';
import { generateAISummary } from '../services/geminiService.js';

// @desc    Get all articles with search, newsletter filtering, and pagination
// @route   GET /api/articles
// @access  Public
export const getArticles = async (req, res, next) => {
  try {
    const { page = 1, limit = 6, search, newsletterId } = req.query;

    const pageNumber = parseInt(page);
    const limitNumber = parseInt(limit);
    const skip = (pageNumber - 1) * limitNumber;

    let query = {};

    // Filter by newsletter
    if (newsletterId) {
      query.newsletterId = newsletterId;
    }

    // Search query
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { summary: { $regex: search, $options: 'i' } },
        { source: { $regex: search, $options: 'i' } }
      ];
    }

    // Get total count for pagination headers/meta
    const totalArticles = await Article.countDocuments(query);

    const articles = await Article.find(query)
      .sort({ publishedAt: -1 })
      .skip(skip)
      .limit(limitNumber);

    res.status(200).json({
      success: true,
      pagination: {
        total: totalArticles,
        page: pageNumber,
        limit: limitNumber,
        pages: Math.ceil(totalArticles / limitNumber)
      },
      data: articles
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single article details and generate AI summary if it doesn't exist
// @route   GET /api/articles/:id
// @access  Public
export const getArticleById = async (req, res, next) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article) {
      res.status(404);
      throw new Error(`Article not found with id of ${req.params.id}`);
    }

    // Generate AI Summary if empty
    if (!article.aiSummary) {
      const summary = await generateAISummary(article.title, article.content);
      article.aiSummary = summary;
      await article.save();
    }

    res.status(200).json({
      success: true,
      data: article
    });
  } catch (error) {
    next(error);
  }
};
