import mongoose from 'mongoose';

const articleSchema = new mongoose.Schema(
  {
    newsletterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Newsletter',
      required: [true, 'Newsletter ID is required']
    },
    title: {
      type: String,
      required: [true, 'Article title is required'],
      trim: true
    },
    summary: {
      type: String,
      required: [true, 'Article summary is required']
    },
    content: {
      type: String,
      required: [true, 'Article content is required']
    },
    source: {
      type: String,
      required: [true, 'Source (newsletter name) is required']
    },
    publishedAt: {
      type: Date,
      default: Date.now
    },
    aiSummary: {
      type: String,
      default: ''
    }
  },
  {
    timestamps: true
  }
);

// Index for full-text search
articleSchema.index({ title: 'text', summary: 'text', content: 'text', source: 'text' });

const Article = mongoose.model('Article', articleSchema);
export default Article;
