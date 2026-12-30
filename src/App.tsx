import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import GlobalBackground from './components/GlobalBackground';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import DownloadGateModal from './components/DownloadGateModal';
import GlassSlasher from './components/GlassSlasher';
import ScytheCursor from './components/ScytheCursor';
import ScrollProgress from './components/ScrollProgress';
import Home from './home/Home';
import SetupGuidePage from './pages/SetupGuidePage';
import PossibilitiesPage from './pages/PossibilitiesPage';
import LoginPage from './pages/LoginPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const timer = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 140);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <MotionConfig reducedMotion="user">
          <GlobalBackground />
          <div className="site">
            <ScrollManager />
            <ScrollProgress />
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/setup" element={<SetupGuidePage />} />
                <Route path="/possibilities" element={<PossibilitiesPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/privacy" element={<PrivacyPolicyPage />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route path="*" element={<Home />} />
              </Routes>
            </main>
            <Footer />
          </div>
          <DownloadGateModal />
          <GlassSlasher />
          <ScytheCursor />
        </MotionConfig>
      </ThemeProvider>
    </BrowserRouter>
  );
}
