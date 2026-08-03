import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import HomePage from './pages/HomePage';
import IdeaDetailPage from './pages/IdeaDetailPage';
import DashboardPage from './pages/DashboardPage';
import MarketValidationPage from './pages/MarketValidationPage';
import Header from './components/Header';
import Footer from './components/Footer';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen font-sans bg-[#131211] text-[#f4efe6] selection:bg-[#da684a] selection:text-white overflow-x-hidden">
          <Header />
          <main className="flex-grow max-w-7xl w-full mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-8">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/idea/:id" element={<IdeaDetailPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/validation" element={<MarketValidationPage />} />
              <Route path="/market-validation" element={<MarketValidationPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </HashRouter>
    </AuthProvider>
  );
};

export default App;
