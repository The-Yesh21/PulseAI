import React from 'react';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';
import { useBookmark } from '../context/BookmarkContext';

const Toast = () => {
  const { toastMessage } = useBookmark();

  if (!toastMessage) return null;

  const { text, type } = toastMessage;

  const themeClasses = {
    success: 'bg-emerald-500 text-white dark:bg-emerald-600',
    error: 'bg-rose-500 text-white dark:bg-rose-600',
    info: 'bg-indigo-500 text-white dark:bg-indigo-600',
    warning: 'bg-amber-500 text-slate-900 dark:bg-amber-600 dark:text-white'
  };

  const Icon = {
    success: CheckCircle,
    error: AlertCircle,
    info: Info,
    warning: AlertCircle
  }[type] || Info;

  return (
    <div className="fixed bottom-5 right-5 z-50 animate-bounce flex items-center gap-3 px-4 py-3 rounded-xl shadow-2xl transition-all duration-300 max-w-sm border border-white/10 glass bg-opacity-90">
      <div className={`p-1.5 rounded-lg ${themeClasses[type]}`}>
        <Icon size={18} />
      </div>
      <p className="text-sm font-medium text-slate-800 dark:text-white">{text}</p>
    </div>
  );
};

export default Toast;
