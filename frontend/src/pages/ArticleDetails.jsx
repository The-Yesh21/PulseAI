import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Bookmark, BookmarkCheck, Calendar, Sparkles, BookOpen, Clock } from 'lucide-react';
import { useBookmark } from '../context/BookmarkContext';
import { DetailsSkeleton } from '../components/Skeleton';

const ArticleDetails = () => {
  const { id } = useParams();
  const { getArticleById, isBookmarked, addBookmark, removeBookmark, bookmarks } = useBookmark();
  
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('summary'); // 'summary' or 'original' for mobile screens

  useEffect(() => {
    const fetchArticle = async () => {
      setLoading(true);
      try {
        const data = await getArticleById(id);
        setArticle(data);
      } catch (error) {
        console.error('Error fetching article:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchArticle();
  }, [id]);

  if (loading) {
    return <DetailsSkeleton />;
  }

  if (!article) {
    return (
      <div className="max-w-xl mx-auto py-12 text-center">
        <h3 className="text-xl font-bold mb-2">Article not found</h3>
        <p className="text-slate-500 mb-6">The article you are trying to view could not be loaded or has been deleted.</p>
        <Link to="/" className="px-4 py-2 bg-violet-500 text-white rounded-xl font-bold text-xs">
          Back to Feed
        </Link>
      </div>
    );
  }

  const bookmarked = isBookmarked(article._id);

  const handleBookmarkToggle = () => {
    if (bookmarked) {
      const b = bookmarks.find(b => b.articleId?._id === article._id || b.articleId === article._id);
      if (b) removeBookmark(b._id, article._id);
    } else {
      addBookmark(article._id);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  };

  // Helper to parse the custom markdown style placeholders in AI summary
  const renderAISummary = (summaryText) => {
    if (!summaryText) return <p className="text-slate-400">Loading AI Summary...</p>;
    
    // Split by sections starting with ###
    const sections = summaryText.split('###');
    
    return sections.map((section, idx) => {
      if (!section.trim()) return null;
      
      const lines = section.split('\n');
      const header = lines[0].trim();
      const bodyLines = lines.slice(1);
      
      return (
        <div key={idx} className="mb-6 last:mb-0 space-y-2">
          <h4 className="text-md font-bold text-slate-800 dark:text-white flex items-center gap-2">
            {header}
          </h4>
          <div className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed space-y-1">
            {bodyLines.map((line, lIdx) => {
              const trimmedLine = line.trim();
              if (!trimmedLine) return null;
              
              if (trimmedLine.startsWith('-')) {
                // Parse bullet points
                // Look for bold text like **bold**
                const content = trimmedLine.substring(1).trim();
                return (
                  <ul key={lIdx} className="list-disc list-inside pl-2 space-y-1">
                    <li className="marker:text-violet-500">
                      {parseBoldText(content)}
                    </li>
                  </ul>
                );
              }
              return <p key={lIdx}>{parseBoldText(trimmedLine)}</p>;
            })}
          </div>
        </div>
      );
    });
  };

  const parseBoldText = (text) => {
    const regex = /\*\*(.*?)\*\*/g;
    const parts = [];
    let lastIndex = 0;
    let match;
    
    while ((match = regex.exec(text)) !== null) {
      const index = match.index;
      const matchedText = match[1];
      
      if (index > lastIndex) {
        parts.push(text.substring(lastIndex, index));
      }
      
      parts.push(<strong key={index} className="font-semibold text-slate-900 dark:text-white">{matchedText}</strong>);
      lastIndex = regex.lastIndex;
    }
    
    if (lastIndex < text.length) {
      parts.push(text.substring(lastIndex));
    }
    
    return parts.length > 0 ? parts : text;
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* Back & Actions Header */}
      <div className="flex items-center justify-between">
        <Link 
          to="/" 
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to Feed</span>
        </Link>

        <button
          onClick={handleBookmarkToggle}
          className={`flex items-center gap-2 py-2 px-4 rounded-xl text-xs font-bold transition-all duration-300 hover:scale-105 ${
            bookmarked 
              ? 'bg-violet-500 text-white dark:bg-violet-600 shadow-md shadow-violet-500/25' 
              : 'bg-white dark:bg-dark-panel text-slate-500 dark:text-slate-400 border border-slate-100 dark:border-dark-border hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer'
          }`}
        >
          {bookmarked ? (
            <>
              <BookmarkCheck size={14} />
              <span>Bookmarked</span>
            </>
          ) : (
            <>
              <Bookmark size={14} />
              <span>Save for Later</span>
            </>
          )}
        </button>
      </div>

      {/* Meta Title Block */}
      <div className="space-y-3 pb-2 border-b border-slate-100 dark:border-dark-border/40">
        <div className="flex flex-wrap items-center gap-3">
          <Link 
            to={`/newsletter/${article.newsletterId}`}
            className="px-3 py-1 text-xs font-semibold rounded-full bg-violet-50 hover:bg-violet-100 dark:bg-violet-950/20 dark:hover:bg-violet-950/40 text-violet-600 dark:text-violet-400 border border-violet-100 dark:border-violet-900/50 transition-colors"
          >
            {article.source}
          </Link>
          <div className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500 font-bold">
            <Calendar size={13} />
            <span>{formatDate(article.publishedAt)}</span>
          </div>
        </div>
        <h2 className="text-xl md:text-3xl font-extrabold text-slate-800 dark:text-white leading-snug">
          {article.title}
        </h2>
      </div>

      {/* Mobile Tab Selectors */}
      <div className="flex lg:hidden rounded-xl bg-slate-100 dark:bg-dark-border p-1">
        <button
          onClick={() => setActiveTab('summary')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
            activeTab === 'summary' 
              ? 'bg-white dark:bg-dark-panel text-slate-800 dark:text-white shadow-sm' 
              : 'text-slate-400 dark:text-slate-500'
          }`}
        >
          AI Summary
        </button>
        <button
          onClick={() => setActiveTab('original')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
            activeTab === 'original' 
              ? 'bg-white dark:bg-dark-panel text-slate-800 dark:text-white shadow-sm' 
              : 'text-slate-400 dark:text-slate-500'
          }`}
        >
          Original Article
        </button>
      </div>

      {/* Dual Panel Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Panel: Original Article */}
        <article className={`lg:col-span-7 bg-white dark:bg-dark-panel border border-slate-100 dark:border-dark-border rounded-3xl p-6 md:p-8 space-y-6 shadow-sm ${
          activeTab === 'original' ? 'block' : 'hidden lg:block'
        }`}>
          <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2 border-b border-slate-50 dark:border-dark-border/40 pb-4">
            <BookOpen size={18} className="text-slate-400" />
            <span>Full Issue Content</span>
          </h3>

          <div className="text-sm md:text-base text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line space-y-4">
            {article.content}
          </div>
        </article>

        {/* Right Panel: AI Summarized Hub */}
        <section className={`lg:col-span-5 border border-violet-100 dark:border-violet-950/40 rounded-3xl p-6 md:p-8 space-y-6 shadow-xl shadow-violet-500/5 dark:shadow-none glass relative overflow-hidden ${
          activeTab === 'summary' ? 'block' : 'hidden lg:block'
        }`}>
          
          {/* Subtle glow layer in dark mode */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-violet-500/10 dark:bg-violet-600/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="flex items-center justify-between border-b border-violet-100 dark:border-violet-900/30 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-lg bg-violet-600 text-white pulse-glow">
                <Sparkles size={16} />
              </div>
              <h3 className="font-extrabold text-slate-800 dark:text-white tracking-tight">
                AI Summary Insights
              </h3>
            </div>
            <span className="px-2.5 py-0.5 text-3xs font-extrabold rounded bg-violet-500/10 text-violet-500 uppercase tracking-widest">
              Gemini Flash
            </span>
          </div>

          <div className="space-y-4">
            {renderAISummary(article.aiSummary)}
          </div>

          {/* Integration disclaimer */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-dark-bg/60 border border-slate-100 dark:border-dark-border text-2xs text-slate-400 dark:text-slate-500 leading-normal flex items-start gap-2.5">
            <Sparkles size={14} className="text-violet-500 mt-0.5 shrink-0" />
            <p>
              This summary was pre-processed by Google Gemini. The application is pre-architected to dynamically fetch summaries directly from the Google Generative AI API during runtime if configured.
            </p>
          </div>

        </section>

      </div>

    </div>
  );
};

export default ArticleDetails;
