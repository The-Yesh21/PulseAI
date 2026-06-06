import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, BookmarkCheck, Calendar, ArrowRight } from 'lucide-react';
import { useBookmark } from '../context/BookmarkContext';

const ArticleCard = ({ article }) => {
  const { isBookmarked, addBookmark, removeBookmark, bookmarks } = useBookmark();
  const bookmarked = isBookmarked(article._id);

  const handleBookmarkToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (bookmarked) {
      // Find bookmark ID
      const b = bookmarks.find(b => b.articleId?._id === article._id || b.articleId === article._id);
      if (b) removeBookmark(b._id, article._id);
    } else {
      addBookmark(article._id);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="dark-card rounded-2xl p-6 flex flex-col justify-between h-[270px] relative hover-scale group bg-white">
      <div>
        <div className="flex justify-between items-center mb-4">
          <span className="px-3 py-1 text-xs font-semibold rounded-full bg-violet-50 dark:bg-violet-950/30 text-violet-600 dark:text-violet-400 border border-violet-100 dark:border-violet-900/50">
            {article.source}
          </span>
          <div className="flex items-center gap-1 text-xs text-slate-400 dark:text-slate-500">
            <Calendar size={12} />
            <span>{formatDate(article.publishedAt)}</span>
          </div>
        </div>

        <Link to={`/article/${article._id}`} className="block group-hover:text-violet-500 dark:group-hover:text-violet-400 transition-colors">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white line-clamp-2 mb-2 leading-snug">
            {article.title}
          </h3>
        </Link>
        <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
          {article.summary}
        </p>
      </div>

      <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-100 dark:border-dark-border/40">
        <Link 
          to={`/article/${article._id}`} 
          className="inline-flex items-center gap-1 text-xs font-semibold text-violet-600 dark:text-violet-400 hover:text-violet-700 dark:hover:text-violet-300"
        >
          <span>Read & Summarize</span>
          <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
        </Link>

        <button
          onClick={handleBookmarkToggle}
          className={`p-2 rounded-full transition-all duration-300 hover:scale-110 ${
            bookmarked 
              ? 'bg-violet-500 text-white dark:bg-violet-600' 
              : 'bg-slate-50 text-slate-400 dark:bg-slate-800 dark:text-slate-500 hover:text-violet-500 hover:bg-violet-50 dark:hover:bg-violet-950/30 dark:hover:text-violet-400'
          }`}
          title={bookmarked ? 'Remove Bookmark' : 'Bookmark Article'}
        >
          {bookmarked ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
        </button>
      </div>
    </div>
  );
};

export default ArticleCard;
