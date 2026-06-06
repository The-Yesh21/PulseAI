import mongoose from 'mongoose';

const newsletterSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Newsletter name is required'],
      trim: true
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Description is required']
    },
    rssUrl: {
      type: String,
      trim: true,
      default: ''
    }
  },
  {
    timestamps: true
  }
);

// Index for search queries
newsletterSchema.index({ name: 'text', category: 'text', description: 'text' });

const Newsletter = mongoose.model('Newsletter', newsletterSchema);
export default Newsletter;
