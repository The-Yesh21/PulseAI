import React from 'react';

export const ArticleSkeleton = () => {
  return (
    <div className="rounded-2xl border border-slate-100 dark:border-dark-border p-6 bg-white dark:bg-dark-panel flex flex-col justify-between h-[250px] animate-pulse">
      <div>
        <div className="flex justify-between items-center mb-4">
          <div className="h-5 w-24 bg-slate-200 dark:bg-slate-800 rounded-md"></div>
          <div className="h-4 w-16 bg-slate-200 dark:bg-slate-800 rounded-md"></div>
        </div>
        <div className="h-6 w-3/4 bg-slate-300 dark:bg-slate-700 rounded-md mb-3"></div>
        <div className="h-4 w-full bg-slate-200 dark:bg-slate-800 rounded-md mb-2"></div>
        <div className="h-4 w-5/6 bg-slate-200 dark:bg-slate-800 rounded-md"></div>
      </div>
      <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-50 dark:border-dark-border">
        <div className="h-8 w-24 bg-slate-200 dark:bg-slate-800 rounded-lg"></div>
        <div className="h-8 w-8 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
      </div>
    </div>
  );
};

export const NewsletterSkeleton = () => {
  return (
    <div className="rounded-2xl border border-slate-100 dark:border-dark-border p-6 bg-white dark:bg-dark-panel animate-pulse flex flex-col justify-between h-[220px]">
      <div>
        <div className="flex justify-between items-center mb-3">
          <div className="h-7 w-36 bg-slate-300 dark:bg-slate-700 rounded-md"></div>
          <div className="h-5 w-20 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
        </div>
        <div className="h-4 w-full bg-slate-200 dark:bg-slate-800 rounded-md mb-2"></div>
        <div className="h-4 w-5/6 bg-slate-200 dark:bg-slate-800 rounded-md mb-2"></div>
        <div className="h-4 w-4/6 bg-slate-200 dark:bg-slate-800 rounded-md"></div>
      </div>
      <div className="h-10 w-full bg-slate-200 dark:bg-slate-800 rounded-xl mt-4"></div>
    </div>
  );
};

export const DetailsSkeleton = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-pulse p-4">
      <div className="h-4 w-24 bg-slate-200 dark:bg-slate-800 rounded-md"></div>
      <div className="h-10 w-2/3 bg-slate-300 dark:bg-slate-700 rounded-lg"></div>
      <div className="flex items-center gap-4">
        <div className="h-5 w-32 bg-slate-200 dark:bg-slate-800 rounded-md"></div>
        <div className="h-5 w-4 bg-slate-200 dark:bg-slate-800 rounded-md"></div>
        <div className="h-5 w-24 bg-slate-200 dark:bg-slate-800 rounded-md"></div>
      </div>
      <div className="border border-slate-100 dark:border-dark-border rounded-2xl p-6 space-y-4">
        <div className="h-4 w-full bg-slate-200 dark:bg-slate-800 rounded-md"></div>
        <div className="h-4 w-full bg-slate-200 dark:bg-slate-800 rounded-md"></div>
        <div className="h-4 w-5/6 bg-slate-200 dark:bg-slate-800 rounded-md"></div>
        <div className="h-4 w-4/5 bg-slate-200 dark:bg-slate-800 rounded-md"></div>
      </div>
    </div>
  );
};
