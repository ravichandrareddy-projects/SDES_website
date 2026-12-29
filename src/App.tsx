import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import LandingPage, { SiteFooter, SiteHeader } from './pages/LandingPage';
import SetupGuidePage from './pages/SetupGuidePage';
import PossibilitiesPage from './pages/PossibilitiesPage';
import './site.css';

function Site() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    document.title = pathname === '/setup'
      ? 'Setup Guide | SDES'
      : pathname === '/possibilities' ? 'Possibilities | SDES' : 'SDES | Strict Discipline Enforcement System';
  }, [pathname, hash]);

  return <div className="sdes-site">
    <a className="site-skip" href="#site-content">Skip to content</a>
    <SiteHeader />
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/setup" element={<SetupGuidePage />} />
      <Route path="/possibilities" element={<PossibilitiesPage />} />
      <Route path="*" element={<LandingPage />} />
    </Routes>
    <SiteFooter />
  </div>;
}

export default function App() {
  return <ThemeProvider><Site /></ThemeProvider>;
}
