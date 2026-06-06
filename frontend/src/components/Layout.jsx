import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Compass, 
  Bookmark, 
  Sun, 
  Moon, 
  Menu, 
  X, 
  Activity, 
  Wifi, 
  WifiOff 
} from 'lucide-react';
import { useBookmark } from '../context/BookmarkContext';

const Layout = ({ children }) => {
  const { user, isBackendOnline } = useBookmark();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true); // Default to dark mode for rich aesthetics
  const location = useLocation();

  // Dark Mode Sync
  useEffect(() => {
    const isDark = localStorage.getItem('theme') !== 'light';
    setDarkMode(isDark);
    if (isDark) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const nextDark = !darkMode;
    setDarkMode(nextDark);
    localStorage.setItem('theme', nextDark ? 'dark' : 'light');
    if (nextDark) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  };

  const menuItems = [
    { name: 'Feed', path: '/', icon: LayoutDashboard },
    { name: 'Discover', path: '/discover', icon: Compass },
    { name: 'Bookmarks', path: '/bookmarks', icon: Bookmark }
  ];

  // Helper to determine the header title
  const getHeaderTitle = () => {
    const path = location.pathname;
    if (path === '/') return 'Aggregated Article Feed';
    if (path === '/discover') return 'Newsletter Discovery';
    if (path === '/bookmarks') return 'Saved Bookmarks';
    if (path.startsWith('/article/')) return 'AI Summary Hub';
    if (path.startsWith('/newsletter/')) return 'Newsletter Archive';
    return 'Dashboard';
  };

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-dark-bg text-slate-800 dark:text-slate-200 transition-colors duration-300">
      
      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white/80 dark:bg-dark-panel/80 backdrop-blur-md border-b border-slate-100 dark:border-dark-border z-30 px-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <Menu size={20} />
          </button>
          <Link to="/" className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-violet-600 text-white">
              <Activity size={18} />
            </span>
            <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
              PulseAI
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={toggleDarkMode}
            className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-300"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </header>

      {/* Sidebar Navigation */}
      <aside className={`fixed inset-y-0 left-0 w-64 bg-white dark:bg-dark-panel border-r border-slate-100 dark:border-dark-border z-40 transition-transform duration-300 lg:translate-x-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="h-full flex flex-col justify-between p-6">
          <div>
            {/* Sidebar Logo */}
            <div className="flex items-center justify-between mb-8">
              <Link to="/" className="flex items-center gap-2.5">
                <span className="p-2 rounded-xl bg-violet-600 text-white shadow-lg shadow-violet-500/30 pulse-glow">
                  <Activity size={20} />
                </span>
                <span className="font-extrabold text-2xl tracking-tight bg-gradient-to-r from-violet-500 via-indigo-500 to-fuchsia-500 bg-clip-text text-transparent">
                  PulseAI
                </span>
              </Link>
              <button 
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X size={18} />
              </button>
            </div>

            {/* Offline Alert Bar */}
            <div className={`mb-6 p-3 rounded-xl border flex items-center gap-2.5 text-xs ${
              isBackendOnline 
                ? 'bg-emerald-50/50 border-emerald-100/50 text-emerald-600 dark:bg-emerald-950/10 dark:border-emerald-900/30 dark:text-emerald-400' 
                : 'bg-amber-50/50 border-amber-100/50 text-amber-600 dark:bg-amber-950/10 dark:border-amber-900/30 dark:text-amber-400'
            }`}>
              {isBackendOnline ? <Wifi size={14} /> : <WifiOff size={14} />}
              <span className="font-medium">
                {isBackendOnline ? 'System Online (Atlas Connected)' : 'Mock Fallback Mode Enabled'}
              </span>
            </div>

            {/* Menu Links */}
            <nav className="space-y-1.5">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setSidebarOpen(false)}
                    className={({ isActive }) => `flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                      isActive 
                        ? 'bg-violet-500 text-white shadow-md shadow-violet-500/25' 
                        : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    <Icon size={18} />
                    <span>{item.name}</span>
                  </NavLink>
                );
              })}
            </nav>
          </div>

          {/* User Profile & Theme Toggle */}
          <div className="space-y-4 pt-6 border-t border-slate-100 dark:border-dark-border/40">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleDarkMode}
              className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40 hover:text-slate-800 dark:hover:text-slate-200 transition-all duration-300"
            >
              <span className="flex items-center gap-3.5">
                {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                <span>{darkMode ? 'Light Theme' : 'Dark Theme'}</span>
              </span>
            </button>

            {/* User Profile Card */}
            {user && (
              <div className="flex items-center gap-3 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/30">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-violet-500 to-indigo-500 flex items-center justify-center text-white font-bold text-sm shadow-sm">
                  {user.username.substring(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 truncate leading-snug">
                    {user.username}
                  </h4>
                  <p className="text-xs text-slate-400 dark:text-slate-500 truncate leading-none mt-0.5">
                    {user.email}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col lg:pl-64 min-w-0">
        
        {/* Top Navbar Header */}
        <header className="hidden lg:flex h-20 items-center justify-between px-8 bg-slate-50/50 dark:bg-dark-bg/50 border-b border-slate-100 dark:border-dark-border/40 sticky top-0 z-20 backdrop-blur-md">
          <h1 className="text-2xl font-extrabold text-slate-800 dark:text-white tracking-tight">
            {getHeaderTitle()}
          </h1>
          <div className="flex items-center gap-4">
            <div className="text-xs text-slate-400 dark:text-slate-500 font-medium">
              Press <code className="px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 rounded">Ctrl + D</code> to Bookmark page
            </div>
          </div>
        </header>

        {/* Dynamic Page Component */}
        <main className="flex-1 p-6 lg:p-8 pt-20 lg:pt-6 overflow-y-auto">
          {children}
        </main>
      </div>

    </div>
  );
};

export default Layout;
