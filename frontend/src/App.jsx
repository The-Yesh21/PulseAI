import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { BookmarkProvider } from './context/BookmarkContext';
import Layout from './components/Layout';
import Toast from './components/Toast';
import Dashboard from './pages/Dashboard';
import Discovery from './pages/Discovery';
import Bookmarks from './pages/Bookmarks';
import ArticleDetails from './pages/ArticleDetails';
import NewsletterDetails from './pages/NewsletterDetails';

function App() {
  return (
    <BookmarkProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/discover" element={<Discovery />} />
            <Route path="/bookmarks" element={<Bookmarks />} />
            <Route path="/article/:id" element={<ArticleDetails />} />
            <Route path="/newsletter/:id" element={<NewsletterDetails />} />
          </Routes>
        </Layout>
        <Toast />
      </Router>
    </BookmarkProvider>
  );
}

export default App;
