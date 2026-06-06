import React, { useState, useEffect } from 'react';
import { Search, Compass, Rss } from 'lucide-react';
import { useBookmark } from '../context/BookmarkContext';
import NewsletterCard from '../components/NewsletterCard';
import { NewsletterSkeleton } from '../components/Skeleton';
import EmptyState from '../components/EmptyState';

const CATEGORIES = ['All', 'Tech & Dev', 'AI & ML', 'Finance & Business'];

const Discovery = () => {
  const { getNewsletters } = useBookmark();
  const [newsletters, setNewsletters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    const loadNewsletters = async () => {
      setLoading(true);
      try {
        const data = await getNewsletters(category, search);
        setNewsletters(data);
      } catch (error) {
        console.error('Error loading newsletters:', error);
      } finally {
        setLoading(false);
      }
    };

    loadNewsletters();
  }, [category, search]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* Intro Hero Section */}
      <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-xl shadow-teal-500/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_40%)]"></div>
        <div className="relative z-10 max-w-2xl space-y-2">
          <span className="px-3 py-1 text-xs font-semibold rounded-full bg-white/20 text-white border border-white/10 backdrop-blur-sm">
            🌐 Curated Publications
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            Explore Industry Newsletters
          </h2>
          <p className="text-sm md:text-base text-teal-100 leading-relaxed font-medium">
            Discover and subscribe to premier newsletters. Search publications across technological, artificial intelligence, and financial landscapes to customize your feeds.
          </p>
        </div>
      </div>

      {/* Control Actions Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between pb-2">
        {/* Search Input */}
        <div className="relative w-full md:w-96 group">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 transition-colors group-focus-within:text-emerald-500" />
          <input
            type="text"
            placeholder="Search newsletters by name or topics..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-white dark:bg-dark-panel border border-slate-100 dark:border-dark-border rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300 shadow-sm"
          />
        </div>

        {/* Categories Pills */}
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-300 hover-scale cursor-pointer ${
                category === cat
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                  : 'bg-white dark:bg-dark-panel text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 border border-slate-100 dark:border-dark-border'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Newsletters Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <NewsletterSkeleton key={i} />
          ))}
        </div>
      ) : newsletters.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {newsletters.map((newsletter) => (
            <NewsletterCard key={newsletter._id} newsletter={newsletter} />
          ))}
        </div>
      ) : (
        <EmptyState 
          icon={Compass}
          title="No newsletters found"
          description="We couldn't find any newsletter channels matching your keywords or selected category filters."
          action={
            <button
              onClick={() => {
                setSearch('');
                setCategory('All');
              }}
              className="px-4 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-all cursor-pointer"
            >
              Clear Filters
            </button>
          }
        />
      )}

    </div>
  );
};

export default Discovery;
