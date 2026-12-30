import { Link } from 'react-router-dom';
import SdesWordmark from './SdesWordmark';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__wordmark">
              <SdesWordmark />
            </div>
            <p className="footer__tagline">
              Strict Discipline Obsessed EGO System. A local-first focus enforcement OS for
              Windows, macOS, Linux and the browser — with Android coming to Google Play.
            </p>
            <a href="mailto:sdoes141225@gmail.com" className="footer__mail">
              sdoes141225@gmail.com
            </a>
          </div>

          <div className="footer__cols">
            <div className="footer__col">
              <div className="footer__col-title">Product</div>
              <Link to="/#system" className="footer__link">The System</Link>
              <Link to="/#features" className="footer__link">Features</Link>
              <Link to="/#download" className="footer__link">Download</Link>
            </div>
            <div className="footer__col">
              <div className="footer__col-title">Resources</div>
              <a href="/about" className="footer__link">About SDOES</a>
              <Link to="/setup" className="footer__link">Setup Guide</Link>
              <Link to="/login" className="footer__link">Sign In</Link>
              <Link to="/#faq" className="footer__link">FAQ</Link>
            </div>
            <div className="footer__col">
              <div className="footer__col-title">Legal</div>
              <Link to="/privacy" className="footer__link">Privacy Policy</Link>
              <Link to="/terms" className="footer__link">Terms &amp; Conditions</Link>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© 2026 SDOES. All rights reserved.</span>
          <span className="footer__motto">Distraction. Traction. Action.</span>
        </div>
      </div>
    </footer>
  );
}
