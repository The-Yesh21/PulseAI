import React, { useState, useEffect } from 'react';
import { Search, SlidersHorizontal, BookOpen, AlertCircle } from 'lucide-react';
import { useBookmark } from '../context/BookmarkContext';
import ArticleCard from '../components/ArticleCard';
import { ArticleSkeleton } from '../components/Skeleton';
import EmptyState from '../components/EmptyState';

const CATEGORIES = ['All', 'Tech & Dev', 'AI & ML', 'Finance & Business'];

const Dashboard = () => {
  const { getArticles } = useBookmark();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [search]);

  // Load articles
  useEffect(() => {
    const fetchFeed = async () => {
      setLoading(true);
      try {
        const response = await getArticles(page, 6, debouncedSearch);
        if (response && response.success) {
          // If a category filter is active (other than 'All'), we filter the articles client-side 
          // because the articles route filters by newsletterId (which matches the backend requirements).
          // If backend is online, filtering by category client-side works seamlessly.
          let data = response.data || [];
          
          if (category !== 'All') {
            // Mapping categories to source newsletters to filter articles
            const techSources = ['TLDR Tech', 'Hacker News Digest', 'Pragmatic Engineer'];
            const aiSources = ['Superhuman AI', 'The Batch', 'The Batch by DeepLearning.ai'];
            const financeSources = ['Morning Brew', 'Finimize'];

            data = data.filter(article => {
              if (category === 'Tech & Dev') return techSources.includes(article.source);
              if (category === 'AI & ML') return aiSources.includes(article.source);
              if (category === 'Finance & Business') return financeSources.includes(article.source);
              return true;
            });
          }

          setArticles(data);
          setTotalPages(response.pagination?.pages || 1);
          setTotalCount(data.length);
        }
      } catch (error) {
        console.error('Error loading feed:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeed();
  }, [page, debouncedSearch, category]);

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    setPage(1);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* Intro Hero Section */}
      <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-r from-violet-600 via-indigo-600 to-fuchsia-600 text-white shadow-xl shadow-indigo-500/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_40%)]"></div>
        <div className="relative z-10 max-w-2xl space-y-2">
          <span className="px-3 py-1 text-xs font-semibold rounded-full bg-white/20 text-white border border-white/10 backdrop-blur-sm">
            ⚡ What's New Today
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            AI-Engineered Newsletter Digest
          </h2>
          <p className="text-sm md:text-base text-indigo-100 leading-relaxed font-medium">
            PulseAI automatically aggregates insights from leading developer digests, engineering blogs, and market reports. Save articles to generate bulleted summaries powered by Google Gemini.
          </p>
        </div>
      </div>

      {/* Control Actions Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between pb-2">
        {/* Search Input */}
        <div className="relative w-full md:w-96 group">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 transition-colors group-focus-within:text-violet-500" />
          <input
            type="text"
            placeholder="Search titles, briefs, or publishers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-white dark:bg-dark-panel border border-slate-100 dark:border-dark-border rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all duration-300 shadow-sm"
          />
        </div>

        {/* Categories Pills */}
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-300 hover-scale cursor-pointer ${
                category === cat
                  ? 'bg-violet-500 text-white shadow-md shadow-violet-500/20'
                  : 'bg-white dark:bg-dark-panel text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 border border-slate-100 dark:border-dark-border'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid / Feed */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <ArticleSkeleton key={i} />
          ))}
        </div>
      ) : articles.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <ArticleCard key={article._id} article={article} />
            ))}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-slate-100 dark:border-dark-border/40 pt-6 mt-6">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="px-4 py-2 text-xs font-bold rounded-xl border border-slate-100 dark:border-dark-border bg-white dark:bg-dark-panel hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:hover:bg-white dark:disabled:hover:bg-dark-panel transition-all cursor-pointer"
              >
                Previous
              </button>
              <span className="text-xs text-slate-400 dark:text-slate-500 font-bold">
                Page {page} of {totalPages}
              </span>
              <button
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="px-4 py-2 text-xs font-bold rounded-xl border border-slate-100 dark:border-dark-border bg-white dark:bg-dark-panel hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:hover:bg-white dark:disabled:hover:bg-dark-panel transition-all cursor-pointer"
              >
                Next
              </button>
            </div>
          )}
        </>
      ) : (
        <EmptyState 
          icon={BookOpen}
          title="No articles match your query"
          description="We couldn't find any articles that matched your search words or category selection. Try clearing your search parameters."
          action={
            <button
              onClick={() => {
                setSearch('');
                setCategory('All');
              }}
              className="px-4 py-2 text-xs font-bold text-white bg-violet-500 hover:bg-violet-600 rounded-xl transition-all cursor-pointer"
            >
              Reset Filters
            </button>
          }
        />
      )}

    </div>
  );
};

export default Dashboard;
