import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Download, Menu, X } from 'lucide-react';
import SdesWordmark from './SdesWordmark';

const SECTION_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'The System', href: '/#system' },
  { label: 'Features', href: '/#features' },
  { label: 'Download', href: '/#download' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="wrap nav__inner">
        <Link to="/" className="nav__brand" aria-label="SDOES home">
          <img src="/sdes-logo.png" alt="" className="nav__logo" width={30} height={30} />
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
          <Link to="/login" className="nav__link">
            Sign In
          </Link>
        </nav>

        <div className="nav__actions">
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
            <Link to="/login" className="nav__drawer-link" onClick={() => setOpen(false)}>
              Sign In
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
