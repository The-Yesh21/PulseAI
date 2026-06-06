import React from 'react';
import { Sparkles } from 'lucide-react';

const EmptyState = ({ 
  icon: Icon = Sparkles, 
  title = 'No content found', 
  description = 'Try adjusting your search filters or check back later.', 
  action 
}) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-12 border border-dashed border-slate-200 dark:border-dark-border rounded-3xl bg-white/40 dark:bg-dark-panel/40 backdrop-blur-sm max-w-xl mx-auto my-8">
      <div className="p-4 rounded-full bg-violet-50 dark:bg-violet-950/30 text-violet-500 dark:text-violet-400 mb-4 animate-pulse">
        <Icon size={36} />
      </div>
      <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-2">{title}</h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mb-6 leading-relaxed">
        {description}
      </p>
      {action && (
        <div className="flex justify-center">
          {action}
        </div>
      )}
    </div>
  );
};

export default EmptyState;
