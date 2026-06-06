import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Rss, BookOpen, Calendar } from 'lucide-react';
import { useBookmark } from '../context/BookmarkContext';
import ArticleCard from '../components/ArticleCard';
import { ArticleSkeleton, DetailsSkeleton } from '../components/Skeleton';
import EmptyState from '../components/EmptyState';

const NewsletterDetails = () => {
  const { id } = useParams();
  const { getNewsletterById, getArticles } = useBookmark();
  
  const [newsletter, setNewsletter] = useState(null);
  const [articles, setArticles] = useState([]);
  const [loadingNewsletter, setLoadingNewsletter] = useState(true);
  const [loadingArticles, setLoadingArticles] = useState(true);

  // Fetch newsletter metadata
  useEffect(() => {
    const fetchMetadata = async () => {
      setLoadingNewsletter(true);
      try {
        const data = await getNewsletterById(id);
        setNewsletter(data);
      } catch (error) {
        console.error('Error fetching newsletter details:', error);
      } finally {
        setLoadingNewsletter(false);
      }
    };
    fetchMetadata();
  }, [id]);

  // Fetch articles associated with this newsletter
  useEffect(() => {
    const fetchArticles = async () => {
      setLoadingArticles(true);
      try {
        const response = await getArticles(1, 12, '', id);
        if (response && response.success) {
          setArticles(response.data || []);
        }
      } catch (error) {
        console.error('Error fetching articles for newsletter:', error);
      } finally {
        setLoadingArticles(false);
      }
    };
    fetchArticles();
  }, [id]);

  if (loadingNewsletter) {
    return <DetailsSkeleton />;
  }

  if (!newsletter) {
    return (
      <div className="max-w-xl mx-auto py-12 text-center">
        <h3 className="text-xl font-bold mb-2">Newsletter not found</h3>
        <p className="text-slate-500 mb-6">The newsletter channel you are looking for does not exist or has been removed.</p>
        <Link to="/discover" className="px-4 py-2 bg-violet-500 text-white rounded-xl font-bold text-xs">
          Back to Discovery
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      
      {/* Back CTA */}
      <div>
        <Link 
          to="/discover" 
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to Discovery</span>
        </Link>
      </div>

      {/* Newsletter Header Card */}
      <div className="p-8 rounded-3xl bg-white dark:bg-dark-panel border border-slate-100 dark:border-dark-border shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-violet-500/10 text-violet-500">
              <Rss size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white leading-tight">
                {newsletter.name}
              </h2>
              <span className="inline-block mt-1 px-3 py-1 text-2xs font-semibold rounded-full bg-violet-50 dark:bg-violet-950/20 text-violet-500 border border-violet-100 dark:border-violet-900/30">
                {newsletter.category}
              </span>
            </div>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
            {newsletter.description}
          </p>
        </div>

        {newsletter.rssUrl && (
          <a
            href={newsletter.rssUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 py-2 px-4 rounded-xl text-xs font-bold bg-slate-50 hover:bg-slate-100 text-slate-500 dark:bg-slate-800/50 dark:hover:bg-slate-800 dark:text-slate-400 border border-slate-100 dark:border-dark-border transition-all cursor-pointer"
          >
            <Rss size={14} className="text-orange-500" />
            <span>RSS Source</span>
          </a>
        )}
      </div>

      {/* Articles Archive Section */}
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <BookOpen size={18} className="text-violet-500" />
            <span>Articles Archive ({articles.length})</span>
          </h3>
        </div>

        {loadingArticles ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <ArticleSkeleton key={i} />
            ))}
          </div>
        ) : articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <ArticleCard key={article._id} article={article} />
            ))}
          </div>
        ) : (
          <EmptyState 
            icon={BookOpen}
            title="Archive empty"
            description={`We haven't indexed any articles from "${newsletter.name}" yet. Check back soon for fresh aggregates.`}
          />
        )}
      </div>

    </div>
  );
};

export default NewsletterDetails;
