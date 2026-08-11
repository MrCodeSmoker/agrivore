import React, { useState, useEffect, useCallback } from 'react';
import { Sun, Moon } from 'lucide-react';
import LandingPage from './pages/LandingPage';
import SignUp from './components/SignUp';
import Login from './components/Login';
import FarmerDashboard from './components/FarmerDashboard';
import BuyerDashboard from './components/BuyerDashboard';
import AdminDashboard from './components/AdminDashboard';
import AdminPortalPage from './pages/AdminPortalPage';

function App() {
  const [appState, setAppState] = useState(() => {
    const path = window.location.pathname;
    if (path === '/admin' || path === '/admin/login') {
      return { currentPage: 'admin-login', userData: null, isInitialLoad: false };
    }
    if (path === '/admin/signup') {
      return { currentPage: 'admin-signup', userData: null, isInitialLoad: false };
    }
    if (path === '/admin/logout') {
      return { currentPage: 'admin-logout', userData: null, isInitialLoad: false };
    }
    return {
      currentPage: 'landing',
      userData: null,
      isInitialLoad: true
    };
  });

  // Theme support
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  // Apply theme to document
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Handle navigation between pages
  const handleNavigate = useCallback((page) => {
    setAppState(prev => {
      const newState = { ...prev, currentPage: page };
      
      // Clear session if navigating to landing page
      if (page === 'landing') {
        localStorage.removeItem('currentUser');
        newState.userData = null;
      }

      // Load user data when navigating to dashboards
      if (page.endsWith('-dashboard')) {
        const currentUser = localStorage.getItem('currentUser');
        if (currentUser) {
          newState.userData = JSON.parse(currentUser).userData;
        }
      }
      
      return newState;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Listen to popstate event (URL pathname changes)
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      if (path === '/admin' || path === '/admin/login') {
        setAppState({ currentPage: 'admin-login', userData: null, isInitialLoad: false });
      } else if (path === '/admin/signup') {
        setAppState({ currentPage: 'admin-signup', userData: null, isInitialLoad: false });
      } else if (path === '/admin/logout') {
        setAppState({ currentPage: 'admin-logout', userData: null, isInitialLoad: false });
      } else if (path === '/admin/dashboard') {
        setAppState({ currentPage: 'admin-dashboard', userData: null, isInitialLoad: false });
      } else {
        setAppState({ currentPage: 'landing', userData: null, isInitialLoad: false });
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const { currentPage, userData } = appState;

  // Check authentication on page change
  useEffect(() => {
    const currentUser = localStorage.getItem('currentUser');
    
    // If trying to access dashboard without being logged in, redirect to login
    if (currentPage.endsWith('-dashboard') && !currentUser) {
      handleNavigate('login');
    }
  }, [currentPage, handleNavigate]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  // Render the appropriate page based on current state
  const renderPage = () => {
    switch (currentPage) {
      case 'login':
        return <Login onNavigate={handleNavigate} />;
      case 'signup':
        return <SignUp onNavigate={handleNavigate} />;
      case 'farmer-dashboard':
        return <FarmerDashboard onNavigate={handleNavigate} userData={userData} />;
      case 'buyer-dashboard':
        return <BuyerDashboard onNavigate={handleNavigate} userData={userData} />;
      case 'admin-dashboard':
        return <AdminDashboard onNavigate={handleNavigate} userData={userData} />;
      case 'admin-login':
        return <AdminPortalPage onNavigate={handleNavigate} mode="login" />;
      case 'admin-signup':
        return <AdminPortalPage onNavigate={handleNavigate} mode="signup" />;
      case 'admin-logout':
        return <AdminPortalPage onNavigate={handleNavigate} mode="logout" />;
      case 'landing':
      default:
        return <LandingPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="App min-h-screen bg-slate-50 dark:bg-[#0b0f19] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {renderPage()}
      
      {/* Floating Theme Toggle */}
      <button
        onClick={toggleTheme}
        className="fixed bottom-6 right-6 z-50 p-3.5 rounded-full shadow-2xl glass-card border border-white/20 dark:border-slate-800/80 text-emerald-600 dark:text-emerald-400 hover:scale-110 active:scale-95 transition-all duration-200"
        aria-label="Toggle Theme"
      >
        {theme === 'light' ? <Moon className="w-6 h-6 animate-pulse" /> : <Sun className="w-6 h-6 animate-pulse" />}
      </button>
    </div>
  );
}

export default App;
