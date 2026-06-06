import React from 'react';
import { Link } from 'react-router-dom';
import { Radio, ArrowRight, Rss } from 'lucide-react';

const NewsletterCard = ({ newsletter }) => {
  const getCategoryColor = (category) => {
    switch (category?.toLowerCase()) {
      case 'tech & dev':
        return 'bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-950/20 dark:text-blue-400 dark:border-blue-900/30';
      case 'ai & ml':
        return 'bg-purple-50 text-purple-600 border-purple-100 dark:bg-purple-950/20 dark:text-purple-400 dark:border-purple-900/30';
      case 'finance & business':
        return 'bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/30';
      default:
        return 'bg-slate-50 text-slate-600 border-slate-100 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700/50';
    }
  };

  return (
    <div className="dark-card rounded-2xl p-6 flex flex-col justify-between h-[230px] hover-scale bg-white">
      <div>
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 text-violet-500">
              <Rss size={18} />
            </div>
            <h3 className="font-bold text-lg text-slate-800 dark:text-white line-clamp-1">
              {newsletter.name}
            </h3>
          </div>
          <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${getCategoryColor(newsletter.category)}`}>
            {newsletter.category}
          </span>
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed mb-4">
          {newsletter.description}
        </p>
      </div>

      <div className="border-t border-slate-100 dark:border-dark-border/40 pt-4 mt-2">
        <Link
          to={`/newsletter/${newsletter._id}`}
          className="w-full inline-flex items-center justify-center gap-2 py-2 px-4 rounded-xl text-xs font-semibold bg-slate-50 hover:bg-violet-500 text-slate-600 hover:text-white dark:bg-slate-800/50 dark:text-slate-300 dark:hover:bg-violet-600 dark:hover:text-white transition-all duration-300"
        >
          <span>Explore Issues</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
};

export default NewsletterCard;
