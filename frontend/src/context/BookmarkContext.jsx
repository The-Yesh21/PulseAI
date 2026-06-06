import React, { createContext, useState, useEffect, useContext } from 'react';

const BookmarkContext = createContext();

const API_BASE_URL = 'http://localhost:5000/api';

// Fallback Mock Data in case backend is offline
const MOCK_NEWSLETTERS = [
  { _id: '1', name: 'TLDR Tech', category: 'Tech & Dev', description: 'Bite-sized tech news for software developers. Keep up to date with developer tools, open-source, and trends.' },
  { _id: '2', name: 'Superhuman AI', category: 'AI & ML', description: 'Learn how to leverage AI to boost your productivity. Get ChatGPT news and guides.' },
  { _id: '3', name: 'Morning Brew', category: 'Finance & Business', description: 'The daily email newsletter covering the latest business news from Wall St. to Silicon Valley.' },
  { _id: '4', name: 'The Batch', category: 'AI & ML', description: 'Curated AI news and analysis by Andrew Ng. Deep dive into neural networks and AI ethics.' },
  { _id: '5', name: 'Hacker News Digest', category: 'Tech & Dev', description: 'Top-rated tech stories, startups, coding advice, and discussions from Hacker News.' },
  { _id: '6', name: 'Pragmatic Engineer', category: 'Tech & Dev', description: 'The #1 newsletter for software engineering managers, tech leads, and developers.' }
];

const MOCK_ARTICLES = [
  {
    _id: 'a1',
    newsletterId: '1',
    title: 'React 19 goes General Availability: What you need to know',
    summary: 'The React team has officially released React 19 to GA. This version introduces Server Actions, Action hooks, the new React Compiler, and built-in support for asset loading.',
    content: 'React 19 is officially here! The main highlights include the React Compiler, which completely automates memoization. We also get Server Actions, allowing secure client-to-server data mutations directly inside forms. Additionally, action hooks like useActionState and useOptimistic make managing loading and response previews intuitive.',
    source: 'TLDR Tech',
    publishedAt: new Date().toISOString(),
    aiSummary: `### 💡 Key Takeaway\nReact 19 GA introduces automated memoization via the React Compiler and simplifies forms and data mutation through native Server Actions.\n\n### 🔑 Key Insights\n- **Zero-Boilerplate Memoization**: The new compiler eliminates manual use of \`useMemo\` and \`useCallback\`.\n- **Form State Revolution**: hooks like \`useActionState\` manage pending states natively.\n- **Built-in SEO**: Native tag injections replace third-party metadata managers.`
  },
  {
    _id: 'a2',
    newsletterId: '2',
    title: 'Claude 3.5 Sonnet sets new benchmarks in coding and reasoning',
    summary: 'Anthropic has announced its latest LLM model, Claude 3.5 Sonnet. It outperforms rivals including GPT-4o on graduate-level reasoning and software engineering tasks.',
    content: 'Anthropic\'s Claude 3.5 Sonnet is a game changer for developers. It scoring 49% on SWE-bench, compared to GPT-4o\'s 38%. It runs at twice the speed of Opus and is priced extremely competitively, facilitating full developer team automation. The new Artifacts feature also permits interactive coding visualizations live in the UI.',
    source: 'Superhuman AI',
    publishedAt: new Date(Date.now() - 3600000 * 4).toISOString(),
    aiSummary: `### 💡 Key Takeaway\nClaude 3.5 Sonnet establishes a clear lead in AI-assisted coding and software tasks while running at double the speed of Opus.\n\n### 🔑 Key Insights\n- **Developer Utility**: Exceeds previous benchmarks in coding logical reasoning tests.\n- **Interactive Canvas**: The new Artifacts sidebar lets you run visual mockups directly.\n- **Cost Efficiency**: High-level reasoning at half the cost and double the throughput.`
  },
  {
    _id: 'a3',
    newsletterId: '3',
    title: 'Nvidia briefly becomes the most valuable company in the world',
    summary: 'Riding the wave of generative AI hardware demands, Nvidia overtook Microsoft and Apple with a market cap exceeding $3.3 trillion.',
    content: 'Nvidia\'s market value peaked at $3.33 trillion yesterday, taking the top spot from Microsoft and Apple. With an 80% market share in enterprise-level AI hardware, the chipmaker has experienced a 262% year-over-year revenue growth. High-margin H100 and Blackwell GPUs continue to fuel massive capital expenditure in Silicon Valley.',
    source: 'Morning Brew',
    publishedAt: new Date(Date.now() - 3600000 * 8).toISOString(),
    aiSummary: `### 💡 Key Takeaway\nNvidia has claimed the title of the world's most valuable company due to its virtual monopoly on high-end AI processor architectures.\n\n### 🔑 Key Insights\n- **Trillion-Dollar Velocity**: Grew from $1T to $3.3T in valuation in just 12 months.\n- **Extreme Profitability**: Hardware profit margins sit at a record-breaking 78%.\n- **Hardware Dependency**: Big Tech players continue spending billions on GPU purchases.`
  },
  {
    _id: 'a4',
    newsletterId: '4',
    title: 'Understanding Low-Rank Adaptation (LoRA) for LLM fine-tuning',
    summary: 'A deep-dive tutorial explaining how LoRA enables fine-tuning massive models on consumer hardware by freezing base weights and introducing small adapter matrices.',
    content: 'LoRA is a revolutionary technique that freezes the base weights of a pre-trained LLM and introduces small, trainable adapter matrices (usually rank 8 or 16) into attention layers. This reduces parameter counts by 99%, making model customization achievable on a single RTX 4090 GPU rather than massive server clusters.',
    source: 'The Batch',
    publishedAt: new Date(Date.now() - 86400000).toISOString(),
    aiSummary: `### 💡 Key Takeaway\nLoRA makes LLM training accessible to startups by freezing base parameters and updating only tiny adapter matrices.\n\n### 🔑 Key Insights\n- **Reduced Memory**: Lowers VRAM requirements during model updates by 99%.\n- **Weight Blending**: Merge adapter weights with the base model to prevent additional inference latency.`
  }
];

export const BookmarkProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [bookmarks, setBookmarks] = useState([]);
  const [isBackendOnline, setIsBackendOnline] = useState(true);
  const [toastMessage, setToastMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  // Custom Toast trigger
  const showToast = (text, type = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Check backend health and load/create user
  useEffect(() => {
    const initializeUser = async () => {
      setLoading(true);
      try {
        // 1. Try querying/onboarding our default user to check backend health
        const response = await fetch(`${API_BASE_URL}/users`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            username: 'pulse_pioneer',
            email: 'pioneer@pulseai.com'
          })
        });

        if (response.ok) {
          const result = await response.json();
          const realUser = result.data;
          
          // Backend is online. Save/update user session with the real MongoDB ObjectId
          setUser(realUser);
          localStorage.setItem('pulse_user', JSON.stringify(realUser));
          setIsBackendOnline(true);
          await loadBookmarks(realUser._id);
        } else {
          throw new Error('Backend did not respond successfully');
        }
      } catch (error) {
        console.warn('Backend is offline. Enabling client-side mock fallback mode.', error);
        setIsBackendOnline(false);
        
        // Fallback: load existing user session or initialize a mock offline user
        const savedUser = localStorage.getItem('pulse_user');
        if (savedUser) {
          const parsed = JSON.parse(savedUser);
          setUser(parsed);
          
          // If the loaded user is mock, initialize mock bookmarks list
          if (!/^[0-9a-fA-F]{24}$/.test(parsed._id)) {
            setBookmarks([{
              _id: 'mb_1',
              userId: parsed._id,
              articleId: MOCK_ARTICLES[1]
            }]);
          } else {
            // Real user but offline
            setBookmarks([]);
          }
        } else {
          const mockUser = {
            _id: 'mock_user_123',
            username: 'pulse_pioneer',
            email: 'pioneer@pulseai.com'
          };
          setUser(mockUser);
          localStorage.setItem('pulse_user', JSON.stringify(mockUser));
          setBookmarks([{
            _id: 'mb_1',
            userId: mockUser._id,
            articleId: MOCK_ARTICLES[1]
          }]);
        }
      } finally {
        setLoading(false);
      }
    };

    initializeUser();
  }, []);

  // Load Bookmarks from Backend/Local
  const loadBookmarks = async (userId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/bookmarks?userId=${userId}`);
      if (response.ok) {
        const result = await response.json();
        setBookmarks(result.data);
      } else {
        throw new Error('Failed to load bookmarks');
      }
    } catch (error) {
      console.warn('Failed to load bookmarks from backend, loading mock offline bookmarks instead.');
      // Initialize with mock data if not already set
      if (bookmarks.length === 0) {
        setBookmarks([{
          _id: 'mb_1',
          userId: userId,
          articleId: MOCK_ARTICLES[1]
        }]);
      }
    }
  };

  // Register or Login a User
  const loginUser = async (username, email) => {
    setLoading(true);
    try {
      if (isBackendOnline) {
        const response = await fetch(`${API_BASE_URL}/users`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, email })
        });
        const result = await response.json();
        if (response.ok) {
          setUser(result.data);
          localStorage.setItem('pulse_user', JSON.stringify(result.data));
          await loadBookmarks(result.data._id);
          showToast(`Welcome back, ${result.data.username}!`, 'success');
          return { success: true };
        } else {
          showToast(result.message || 'Login failed', 'error');
          return { success: false, error: result.message };
        }
      } else {
        // Mock login
        const mockUser = {
          _id: `mock_user_${Math.random().toString(36).substr(2, 9)}`,
          username,
          email
        };
        setUser(mockUser);
        localStorage.setItem('pulse_user', JSON.stringify(mockUser));
        setBookmarks([]);
        showToast(`Logged in as ${username} (Offline Mode)`, 'success');
        return { success: true };
      }
    } catch (error) {
      showToast('Network error, login failed', 'error');
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  // Fetch Newsletters
  const getNewsletters = async (category = 'All', search = '') => {
    try {
      if (isBackendOnline) {
        let url = `${API_BASE_URL}/newsletters?`;
        if (category && category !== 'All') url += `category=${encodeURIComponent(category)}&`;
        if (search) url += `search=${encodeURIComponent(search)}`;
        
        const response = await fetch(url);
        if (response.ok) {
          const result = await response.json();
          return result.data;
        }
      }
      
      // Fallback Filter
      let filtered = [...MOCK_NEWSLETTERS];
      if (category && category !== 'All') {
        filtered = filtered.filter(n => n.category.toLowerCase() === category.toLowerCase());
      }
      if (search) {
        filtered = filtered.filter(n => 
          n.name.toLowerCase().includes(search.toLowerCase()) || 
          n.description.toLowerCase().includes(search.toLowerCase())
        );
      }
      return filtered;
    } catch (error) {
      console.error('Error fetching newsletters:', error);
      return MOCK_NEWSLETTERS;
    }
  };

  // Fetch single newsletter details
  const getNewsletterById = async (id) => {
    try {
      if (isBackendOnline) {
        const response = await fetch(`${API_BASE_URL}/newsletters/${id}`);
        if (response.ok) {
          const result = await response.json();
          return result.data;
        }
      }
      return MOCK_NEWSLETTERS.find(n => n._id === id) || MOCK_NEWSLETTERS[0];
    } catch (error) {
      return MOCK_NEWSLETTERS[0];
    }
  };

  // Fetch Articles
  const getArticles = async (page = 1, limit = 6, search = '', newsletterId = '') => {
    try {
      if (isBackendOnline) {
        let url = `${API_BASE_URL}/articles?page=${page}&limit=${limit}&`;
        if (search) url += `search=${encodeURIComponent(search)}&`;
        if (newsletterId) url += `newsletterId=${newsletterId}`;
        
        const response = await fetch(url);
        if (response.ok) {
          return await response.json();
        }
      }

      // Offline mock implementation
      let filtered = [...MOCK_ARTICLES];
      if (newsletterId) {
        filtered = filtered.filter(a => a.newsletterId === newsletterId);
      }
      if (search) {
        filtered = filtered.filter(a => 
          a.title.toLowerCase().includes(search.toLowerCase()) ||
          a.summary.toLowerCase().includes(search.toLowerCase()) ||
          a.source.toLowerCase().includes(search.toLowerCase())
        );
      }

      const total = filtered.length;
      const pages = Math.ceil(total / limit);
      const start = (page - 1) * limit;
      const paginatedData = filtered.slice(start, start + limit);

      return {
        success: true,
        pagination: {
          total,
          page,
          limit,
          pages
        },
        data: paginatedData
      };
    } catch (error) {
      console.error('Error fetching articles:', error);
      return { success: false, data: [] };
    }
  };

  // Fetch Single Article details & AI Summary
  const getArticleById = async (id) => {
    try {
      if (isBackendOnline) {
        const response = await fetch(`${API_BASE_URL}/articles/${id}`);
        if (response.ok) {
          const result = await response.json();
          return result.data;
        }
      }
      return MOCK_ARTICLES.find(a => a._id === id) || MOCK_ARTICLES[0];
    } catch (error) {
      return MOCK_ARTICLES[0];
    }
  };

  // Add Bookmark
  const addBookmark = async (articleId) => {
    if (!user) {
      showToast('Please register/login to bookmark articles', 'error');
      return;
    }

    try {
      if (isBackendOnline) {
        const response = await fetch(`${API_BASE_URL}/bookmarks`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userId: user._id,
            articleId
          })
        });

        if (response.ok) {
          const result = await response.json();
          // Make sure details are available
          if (result.data.articleId && typeof result.data.articleId === 'string') {
            const articleDetails = await getArticleById(articleId);
            result.data.articleId = articleDetails;
          }
          setBookmarks([result.data, ...bookmarks]);
          showToast('Article saved to bookmarks', 'success');
        }
      } else {
        // Offline bookmarking
        const article = MOCK_ARTICLES.find(a => a._id === articleId);
        const newBookmark = {
          _id: `mock_b_${Math.random().toString(36).substr(2, 9)}`,
          userId: user._id,
          articleId: article
        };
        setBookmarks([newBookmark, ...bookmarks]);
        showToast('Article saved to bookmarks (Offline)', 'success');
      }
    } catch (error) {
      showToast('Could not save bookmark', 'error');
    }
  };

  // Remove Bookmark
  const removeBookmark = async (bookmarkId, articleId) => {
    try {
      let resolvedBookmarkId = bookmarkId;
      
      // If we only have articleId, find the bookmark first
      if (!resolvedBookmarkId && articleId) {
        const found = bookmarks.find(b => b.articleId?._id === articleId || b.articleId === articleId);
        if (found) {
          resolvedBookmarkId = found._id;
        }
      }

      if (!resolvedBookmarkId) return;

      if (isBackendOnline && !resolvedBookmarkId.startsWith('mock_b_')) {
        const response = await fetch(`${API_BASE_URL}/bookmarks/${resolvedBookmarkId}`, {
          method: 'DELETE'
        });

        if (response.ok) {
          setBookmarks(bookmarks.filter(b => b._id !== resolvedBookmarkId));
          showToast('Bookmark removed', 'info');
        }
      } else {
        // Offline delete
        setBookmarks(bookmarks.filter(b => b._id !== resolvedBookmarkId));
        showToast('Bookmark removed (Offline)', 'info');
      }
    } catch (error) {
      showToast('Could not remove bookmark', 'error');
    }
  };

  // Check if article is bookmarked
  const isBookmarked = (articleId) => {
    return bookmarks.some(b => b.articleId?._id === articleId || b.articleId === articleId);
  };

  return (
    <BookmarkContext.Provider
      value={{
        user,
        bookmarks,
        isBackendOnline,
        toastMessage,
        loading,
        showToast,
        loginUser,
        getNewsletters,
        getNewsletterById,
        getArticles,
        getArticleById,
        addBookmark,
        removeBookmark,
        isBookmarked
      }}
    >
      {children}
    </BookmarkContext.Provider>
  );
};

export const useBookmark = () => useContext(BookmarkContext);
