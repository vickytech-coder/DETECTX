import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DetectorPage from './pages/DetectorPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import { getCurrentUser, logout } from './services/authService';
import { User } from './types';

export type Page = 'home' | 'about' | 'detector' | 'login' | 'signup' | 'forgot-password' | 'reset-password';

const App: React.FC = () => {
  const [page, setPage] = useState<Page>('home');
  const [currentUser, setCurrentUser] = useState<User | null>(getCurrentUser());
  const [emailForReset, setEmailForReset] = useState<string | null>(null);

  // Simple hash-based routing
  useEffect(() => {
    const handleHashChange = () => {
      let hash = window.location.hash.replace('#', '') as Page;
      const validPages: Page[] = ['home', 'about', 'detector', 'login', 'signup', 'forgot-password', 'reset-password'];
      if (!validPages.includes(hash)) {
        hash = 'home';
      }
      
      // Redirect to login if trying to access detector while logged out
      if (hash === 'detector' && !currentUser) {
        navigate('login');
        return;
      }
      
      setPage(hash);
    };

    window.addEventListener('hashchange', handleHashChange, false);
    handleHashChange(); // Initial page load check

    return () => {
      window.removeEventListener('hashchange', handleHashChange, false);
    };
  }, [currentUser]);

  const navigate = (targetPage: Page) => {
    window.location.hash = targetPage;
  };
  
  const handleLogin = () => {
    setCurrentUser(getCurrentUser());
    navigate('detector');
  };

  const handleLogout = () => {
    logout();
    setCurrentUser(null);
    navigate('home');
  };

  const handlePasswordResetRequest = (email: string) => {
    setEmailForReset(email);
    navigate('reset-password');
  };


  const renderPage = () => {
    switch (page) {
      case 'about':
        return <AboutPage />;
      case 'detector':
        return currentUser ? <DetectorPage /> : <LoginPage onLogin={handleLogin} onNavigate={navigate} />;
      case 'login':
        return <LoginPage onLogin={handleLogin} onNavigate={navigate} />;
      case 'signup':
        return <SignupPage onSignup={handleLogin} onNavigate={navigate} />;
      case 'forgot-password':
        return <ForgotPasswordPage onNavigate={navigate} onPasswordResetRequest={handlePasswordResetRequest} />;
      case 'reset-password':
        return emailForReset ? <ResetPasswordPage email={emailForReset} onNavigate={navigate} /> : <LoginPage onLogin={handleLogin} onNavigate={navigate} />;
      case 'home':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg text-light-text font-sans flex flex-col">
      <Header 
        currentPage={page} 
        currentUser={currentUser} 
        onNavigate={navigate}
        onLogout={handleLogout} 
      />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
};

export default App;