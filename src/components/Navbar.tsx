import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X } from 'lucide-react';
import SdesWordmark from './SdesWordmark';
import { useTheme } from '../context/ThemeContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { loadWebSession, type WebAuthSession } from '../lib/supabaseConfig';

const navLinks = [
  { id: 'home',          label: 'Home',                  section: 'hero',      route: '/' },
  { id: 'about',         label: 'About SDOES',            section: 'sdes-main', route: '/' },
  { id: 'workflow',      label: 'Workflow',              section: 'workflow',  route: '/' },
  { id: 'possibilities', label: 'Endless Possibilities', section: null,        route: '/possibilities' },
  { id: 'setup',         label: 'Setup Guide',           section: null,        route: '/setup' },
  { id: 'faq',           label: 'FAQ',                   section: 'footer',    route: '/' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 980 : false,
  );
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const navigate = useNavigate();
  const location = useLocation();
  const [webUser, setWebUser] = useState<WebAuthSession | null>(() => loadWebSession());

  useEffect(() => {
    const sync = () => setWebUser(loadWebSession());
    window.addEventListener('sdes-web-auth-changed', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('sdes-web-auth-changed', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  useEffect(() => {
    const onResize = () => {
      const mobile = window.innerWidth < 980;
      setIsMobile(mobile);
      if (!mobile) setMobileOpen(false);
    };
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // ── Track scroll position for active state ──
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const y = window.scrollY + 120;
      const sections: { id: string; el: HTMLElement | null }[] = [
        { id: 'hero',      el: document.getElementById('hero') },
        { id: 'workflow',  el: document.getElementById('workflow') },
        { id: 'sdes-main', el: document.getElementById('sdes-main') },
        { id: 'footer',    el: document.getElementById('site-footer') },
      ];

      for (let i = sections.length - 1; i >= 0; i--) {
        const { id, el } = sections[i];
        if (el && el.offsetTop <= y) {
          if (id === 'hero') setActive('home');
          else if (id === 'workflow') setActive('workflow');
          else if (id === 'sdes-main') setActive('about');
          else if (id === 'footer') setActive('faq');
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ── Sync active with route ──
  useEffect(() => {
    setMobileOpen(false);
    if (location.pathname === '/setup') setActive('setup');
    else if (location.pathname === '/possibilities') setActive('possibilities');
    else setActive('home');
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const scrollToSection = (sectionId: string | null) => {
    if (!sectionId) return;
    const el = document.getElementById(sectionId === 'hero' ? 'hero' : sectionId);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 56;
      window.scrollTo({ top: y, behavior: 'auto' });
    } else if (sectionId === 'footer') {
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'auto' });
    }
  };

  const handleNav = (link: typeof navLinks[0]) => {
    setActive(link.id);
    setMobileOpen(false);

    if (link.route === '/setup' || link.route === '/possibilities') {
      navigate(link.route);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => scrollToSection(link.section), 300);
      return;
    }

    scrollToSection(link.section);
  };

  const goToDownload = () => {
    setMobileOpen(false);
    const el = document.getElementById('download-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    else if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => document.getElementById('download-section')?.scrollIntoView({ behavior: 'smooth' }), 400);
    }
  };

  const accent = isDark ? '#00f0ff' : '#6366f1';

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 9999 }}
    >
      <div
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: isMobile ? '0 14px' : '0 36px',
          height: '56px',
          gap: '12px',
          background: isDark
            ? (scrolled || mobileOpen ? 'rgba(2,4,8,0.82)' : 'rgba(2,4,8,0.22)')
            : (scrolled || mobileOpen ? 'rgba(255,255,255,0.88)' : 'rgba(255,255,255,0.25)'),
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          borderBottom: isDark
            ? '1px solid rgba(255,255,255,0.08)'
            : '1px solid rgba(0,0,0,0.08)',
          boxShadow: scrolled
            ? (isDark ? '0 4px 30px rgba(0,0,0,0.5)' : '0 4px 20px rgba(0,0,0,0.08)')
            : 'none',
          transition: 'all 0.25s ease',
        }}
      >
        {/* ── Logo ── */}
        <button
          onClick={() => handleNav(navLinks[0])}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '9px', background: 'none', border: 'none', cursor: 'pointer', padding: 0, flexShrink: 0 }}
        >
          <img
            src="/sdes-logo.png"
            alt="SDOES Logo"
            width={isMobile ? 26 : 30}
            height={isMobile ? 26 : 30}
            style={{
              width: isMobile ? '26px' : '30px',
              height: isMobile ? '26px' : '30px',
              borderRadius: '8px',
              objectFit: 'cover',
              display: 'block',
              flexShrink: 0,
              boxShadow: isDark ? '0 0 12px rgba(6,182,212,0.28)' : '0 2px 8px rgba(15,23,42,0.18)',
            }}
          />
          <span
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 900,
              fontSize: isMobile ? '20px' : '22px',
              letterSpacing: '-0.02em',
              display: 'inline-flex',
              alignItems: 'center',
            }}
          >
            <SdesWordmark />
          </span>
        </button>

        {/* ── Desktop Nav Links ── */}
        {!isMobile && (
          <nav style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
            {navLinks.map((link) => {
              const isActive = active === link.id;
              const isSetup = link.id === 'setup';
              return (
                <button
                  key={link.id}
                  onClick={() => handleNav(link)}
                  style={{
                    position: 'relative',
                    background: isActive
                      ? (isDark ? 'rgba(255,255,255,0.09)' : 'rgba(0,0,0,0.07)')
                      : 'transparent',
                    border: isActive
                      ? `1px solid ${isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)'}`
                      : '1px solid transparent',
                    borderRadius: '10px',
                    color: isActive
                      ? (isDark ? '#ffffff' : '#0f172a')
                      : isSetup
                        ? accent
                        : (isDark ? 'rgba(148,163,184,0.85)' : 'rgba(71,85,105,0.85)'),
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: isSetup ? 700 : 600,
                    fontSize: '13.5px',
                    padding: '8px 14px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    {link.label}
                    {link.id === 'possibilities' && (
                      <span
                        style={{
                          fontSize: '9px',
                          fontFamily: "'JetBrains Mono', monospace",
                          fontWeight: 700,
                          letterSpacing: '0.06em',
                          padding: '2px 6px',
                          borderRadius: '99px',
                          background: isDark ? 'rgba(167,139,250,0.16)' : 'rgba(99,102,241,0.12)',
                          border: `1px solid ${isDark ? 'rgba(167,139,250,0.38)' : 'rgba(99,102,241,0.3)'}`,
                          color: isDark ? '#c4b5fd' : '#4f46e5',
                          textTransform: 'uppercase',
                        }}
                      >
                        Soon
                      </span>
                    )}
                  </span>
                  {isActive && (
                    <span
                      style={{
                        position: 'absolute',
                        bottom: '4px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        display: 'block',
                        width: '16px',
                        height: '2px',
                        borderRadius: '99px',
                        background: accent,
                        boxShadow: `0 0 8px ${accent}`,
                      }}
                    />
                  )}
                </button>
              );
            })}
          </nav>
        )}

        {/* ── Right Actions: Theme + Download + (Mobile Hamburger) ── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '8px' : '10px', flexShrink: 0 }}>
          <button
            onClick={toggleTheme}
            title={isDark ? 'Light Mode' : 'Dark Mode'}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: isMobile ? '34px' : '38px',
              height: isMobile ? '34px' : '38px',
              borderRadius: '10px',
              background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)',
              border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
              color: isDark ? '#94a3b8' : '#64748b',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            type="button"
            onClick={() => navigate('/login')}
            style={{
              padding: isMobile ? '7px 11px' : '8px 14px',
              borderRadius: '10px',
              background: webUser
                ? 'rgba(34,197,94,0.16)'
                : (isDark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.06)'),
              border: webUser
                ? '1px solid rgba(74,222,128,0.45)'
                : (isDark ? '1px solid rgba(255,255,255,0.14)' : '1px solid rgba(15,23,42,0.14)'),
              color: webUser ? '#4ade80' : (isDark ? '#e2e8f0' : '#0f172a'),
              fontFamily: "'Inter', sans-serif",
              fontWeight: 700,
              fontSize: isMobile ? '12px' : '13px',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            {webUser ? webUser.displayName.split(' ')[0] : 'Sign In'}
          </button>

          <button
            onClick={goToDownload}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: isMobile ? '7px 12px' : '9px 18px',
              borderRadius: '10px',
              background: isDark
                ? 'linear-gradient(135deg, rgba(0,240,255,0.2), rgba(0,240,255,0.07))'
                : 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(99,102,241,0.08))',
              border: isDark ? '1px solid rgba(0,240,255,0.4)' : '1px solid rgba(99,102,241,0.4)',
              color: isDark ? '#ffffff' : '#3730a3',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 700,
              fontSize: isMobile ? '12.5px' : '14px',
              cursor: 'pointer',
              transition: 'all 0.25s',
              whiteSpace: 'nowrap',
            }}
          >
            {isMobile ? 'Download' : 'Download SDOES'}
          </button>

          {isMobile && (
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: mobileOpen
                  ? `${accent}20`
                  : (isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)'),
                border: `1px solid ${mobileOpen ? `${accent}50` : (isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)')}`,
                color: mobileOpen ? accent : (isDark ? '#e2e8f0' : '#0f172a'),
                cursor: 'pointer',
              }}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          )}
        </div>
      </div>

      {/* ── Mobile Slide-Down Drawer ── */}
      <AnimatePresence>
        {isMobile && mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
            style={{
              position: 'fixed',
              top: '64px',
              left: '12px',
              right: '12px',
              zIndex: 9998,
              padding: '10px',
              borderRadius: '16px',
              background: isDark ? 'rgba(8, 12, 24, 0.96)' : 'rgba(255, 255, 255, 0.98)',
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.12)'}`,
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
            }}
          >
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNav(link)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 14px',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    textAlign: 'left',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '14.5px',
                    fontWeight: isActive ? 700 : 600,
                    background: isActive ? `${accent}16` : 'transparent',
                    border: isActive ? `1px solid ${accent}40` : '1px solid transparent',
                    color: isActive ? accent : (isDark ? '#e2e8f0' : '#1e293b'),
                  }}
                >
                  <span>{link.label}</span>
                  {link.id === 'possibilities' && (
                    <span
                      style={{
                        fontSize: '10px',
                        fontFamily: "'JetBrains Mono', monospace",
                        fontWeight: 700,
                        letterSpacing: '0.06em',
                        padding: '2px 8px',
                        borderRadius: '99px',
                        background: isDark ? 'rgba(167,139,250,0.18)' : 'rgba(99,102,241,0.12)',
                        border: `1px solid ${isDark ? 'rgba(167,139,250,0.4)' : 'rgba(99,102,241,0.3)'}`,
                        color: isDark ? '#c4b5fd' : '#4f46e5',
                        textTransform: 'uppercase',
                      }}
                    >
                      Soon
                    </span>
                  )}
                </button>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
