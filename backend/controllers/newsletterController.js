import Newsletter from '../models/Newsletter.js';

// @desc    Get all newsletters with search and category filtering
// @route   GET /api/newsletters
// @access  Public
export const getNewsletters = async (req, res, next) => {
  try {
    const { category, search } = req.query;
    let query = {};

    // Filter by category
    if (category && category !== 'All') {
      query.category = { $regex: new RegExp(`^${category}$`, 'i') };
    }

    // Search query
    if (search) {
      // Support text search or regex matching
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } }
      ];
    }

    const newsletters = await Newsletter.find(query).sort({ name: 1 });

    res.status(200).json({
      success: true,
      count: newsletters.length,
      data: newsletters
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single newsletter details
// @route   GET /api/newsletters/:id
// @access  Public
export const getNewsletterById = async (req, res, next) => {
  try {
    const newsletter = await Newsletter.findById(req.params.id);

    if (!newsletter) {
      res.status(404);
      throw new Error(`Newsletter not found with id of ${req.params.id}`);
    }

    res.status(200).json({
      success: true,
      data: newsletter
    });
  } catch (error) {
    next(error);
  }
};
