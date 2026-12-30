import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Download, Menu, UserCheck, X } from 'lucide-react';
import SdesWordmark from './SdesWordmark';
import { loadWebSession, type WebAuthSession } from '../lib/supabaseConfig';

const SECTION_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'The System', href: '/#system' },
  { label: 'Features', href: '/#features' },
  { label: 'Download', href: '/#download' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [webUser, setWebUser] = useState<WebAuthSession | null>(() => loadWebSession());
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const syncAuth = () => setWebUser(loadWebSession());
    window.addEventListener('sdes-web-auth-changed', syncAuth);
    window.addEventListener('storage', syncAuth);
    return () => {
      window.removeEventListener('sdes-web-auth-changed', syncAuth);
      window.removeEventListener('storage', syncAuth);
    };
  }, []);

  useEffect(() => {
    setOpen(false);
    setWebUser(loadWebSession());
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const userShortName = webUser
    ? (webUser.displayName || webUser.email.split('@')[0] || 'Account').split(/\s+/)[0]
    : '';

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="wrap nav__inner">
        <Link to="/" className="nav__brand" aria-label="SDOES home">
          <img src="/sdes-logo.png" alt="" className="nav__logo" width={28} height={28} />
          <span className="nav__wordmark">
            <SdesWordmark />
          </span>
        </Link>

        <nav className="nav__links" aria-label="Primary">
          {SECTION_LINKS.map((l) => (
            <Link key={l.label} to={l.href} className="nav__link">
              {l.label}
            </Link>
          ))}
          <Link to="/setup" className="nav__link">
            Setup Guide
          </Link>
          <Link to="/possibilities" className="nav__link">
            Possibilities
          </Link>
        </nav>

        <div className="nav__actions">
          <Link
            to="/login"
            className={`btn btn--sm nav__auth ${webUser ? 'nav__auth--signed-in' : 'btn--ghost'}`}
            title={webUser ? `Signed in as ${webUser.email}` : 'Sign in to SDOES'}
          >
            {webUser ? (
              <>
                <UserCheck size={14} />
                <span>{userShortName}</span>
              </>
            ) : (
              'Sign In'
            )}
          </Link>
          <Link to="/#download" className="btn btn--primary btn--sm nav__cta">
            <Download size={15} /> Download
          </Link>
          <button
            type="button"
            className="nav__burger"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="nav__drawer">
          <nav className="wrap nav__drawer-inner" aria-label="Mobile">
            {SECTION_LINKS.map((l) => (
              <Link key={l.label} to={l.href} className="nav__drawer-link" onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            ))}
            <Link to="/setup" className="nav__drawer-link" onClick={() => setOpen(false)}>
              Setup Guide
            </Link>
            <Link to="/possibilities" className="nav__drawer-link" onClick={() => setOpen(false)}>
              Possibilities
            </Link>
            <Link to="/login" className="nav__drawer-link" onClick={() => setOpen(false)}>
              {webUser ? `Account (${userShortName})` : 'Sign In'}
            </Link>
            <Link to="/#download" className="btn btn--primary" onClick={() => setOpen(false)}>
              <Download size={16} /> Download SDOES
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
