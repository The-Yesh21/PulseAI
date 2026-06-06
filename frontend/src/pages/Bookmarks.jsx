import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Sparkles, PlusCircle } from 'lucide-react';
import { useBookmark } from '../context/BookmarkContext';
import ArticleCard from '../components/ArticleCard';
import { ArticleSkeleton } from '../components/Skeleton';
import EmptyState from '../components/EmptyState';

const Bookmarks = () => {
  const { bookmarks, loading } = useBookmark();

  // Filter out any invalid references
  const bookmarkedArticles = bookmarks
    .map(b => b.articleId)
    .filter(a => a && a._id);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* Intro Hero Section */}
      <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-r from-violet-600 to-indigo-700 text-white shadow-xl shadow-violet-500/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_40%)]"></div>
        <div className="relative z-10 max-w-2xl space-y-2">
          <span className="px-3 py-1 text-xs font-semibold rounded-full bg-white/20 text-white border border-white/10 backdrop-blur-sm">
            📁 Saved Archive
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            Your Bookmarked Articles
          </h2>
          <p className="text-sm md:text-base text-violet-100 leading-relaxed font-medium">
            Access saved insights and read summarized reports. Bookmark articles to save key takeaways and build your personal knowledge repository.
          </p>
        </div>
      </div>

      {/* Grid List */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <ArticleSkeleton key={i} />
          ))}
        </div>
      ) : bookmarkedArticles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bookmarkedArticles.map((article) => (
            <ArticleCard key={article._id} article={article} />
          ))}
        </div>
      ) : (
        <EmptyState 
          icon={Bookmark}
          title="No bookmarked articles yet"
          description="Build your library of insights! Browse through the aggregated feeds and save articles to review summaries later."
          action={
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-3 text-xs font-extrabold text-white bg-violet-500 hover:bg-violet-600 hover:scale-105 active:scale-95 rounded-xl shadow-lg shadow-violet-500/20 transition-all cursor-pointer"
            >
              <PlusCircle size={16} />
              <span>Explore Latest Feed</span>
            </Link>
          }
        />
      )}

    </div>
  );
};

export default Bookmarks;
