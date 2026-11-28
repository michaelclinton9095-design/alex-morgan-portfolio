import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { PortfolioProvider } from './context/PortfolioContext';
import { PublicPortfolio } from './pages/PublicPortfolio';
import { ScrollToTopOnNavigate, ScrollToTopButton } from './components/ScrollToTop';

export function App() {
  return (
    <ThemeProvider>
      <PortfolioProvider>
        <Router>
          <ScrollToTopOnNavigate />
          <ScrollToTopButton />
          <Routes>
            {/* Public Portfolio Website */}
            <Route path="/" element={<PublicPortfolio />} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </PortfolioProvider>
    </ThemeProvider>
  );
}

export default App;
