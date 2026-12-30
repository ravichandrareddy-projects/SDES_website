import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FileText, ArrowLeft } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import SdesWordmark from '../components/SdesWordmark';

const UPDATED_DATE = 'December 30, 2026';
const CONTACT_EMAIL = 'valtoyreddy@gmail.com';

export default function TermsPage() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  useEffect(() => {
    document.title = 'Terms & Conditions — SDOES V3';
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const cardStyle = {
    padding: 'clamp(22px, 4vw, 36px)',
    borderRadius: '20px',
    background: isDark ? 'rgba(8, 12, 20, 0.86)' : 'rgba(255, 255, 255, 0.92)',
    backdropFilter: 'blur(20px)',
    border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.12)'}`,
    color: isDark ? '#cbd5e1' : '#334155',
    fontSize: '14.5px',
    lineHeight: 1.7,
  };

  const headingStyle = {
    fontFamily: "'Outfit', sans-serif",
    fontSize: '19px',
    fontWeight: 800,
    color: isDark ? '#ffffff' : '#0f172a',
    margin: '26px 0 8px',
  };

  return (
    <section style={{ minHeight: '100svh', padding: '104px 16px 72px', display: 'flex', justifyContent: 'center' }}>
      <article style={{ width: 'min(860px, 96vw)' }}>
        <Link
          to="/"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            marginBottom: '18px', fontSize: '13px', fontWeight: 600,
            color: isDark ? '#94a3b8' : '#475569', textDecoration: 'none',
          }}
        >
          <ArrowLeft size={14} /> Back to Home
        </Link>

        <div style={cardStyle}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <FileText size={24} color="#06b6d4" />
            <span style={{ fontSize: '11.5px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#06b6d4', fontFamily: "'JetBrains Mono', monospace" }}>
              Terms &amp; Conditions
            </span>
          </div>
          <h1 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 900, margin: '0 0 8px', color: isDark ? '#fff' : '#0f172a' }}>
            <SdesWordmark /> V3 Terms &amp; Conditions
          </h1>
          <p style={{ margin: '0 0 18px', fontSize: '13px', color: isDark ? '#94a3b8' : '#64748b' }}>
            Effective date: {UPDATED_DATE} · Strict · Discipline · Obsessed · Ego · System
          </p>

          <p>
            By creating an account, downloading, installing, or using <strong>SDOES V3</strong> (the website, desktop applications,
            browser extension, or mobile companion app), you agree to these Terms &amp; Conditions.
          </p>

          <h2 style={headingStyle}>1. License &amp; Early Access</h2>
          <p>
            We grant you a personal, non-exclusive, non-transferable, revocable license to use SDOES V3 for personal productivity and
            focus management. Version 1 / Early Access is provided free of charge for authorized users and testers; future optional paid
            plans may be introduced separately with clear notice.
          </p>

          <h2 style={headingStyle}>2. Accounts &amp; Tester Access Codes</h2>
          <p>
            You are responsible for keeping your login credentials and any issued tester access code confidential. Do not share, resell,
            or bypass tester access controls, authentication gates, or app integrity mechanisms.
          </p>

          <h2 style={headingStyle}>3. Focus Enforcement &amp; User Responsibility</h2>
          <p>
            SDOES V3 enforces schedules and blocking rules that <strong>you configure</strong>. When <em>Close app</em> mode is selected,
            the app may terminate blocked applications during active focus blocks, which can result in unsaved work being lost inside those apps.
            Use <em>Block app</em> (overlay mode) if you prefer apps not to be closed, and always save important work before starting strict sessions.
          </p>

          <h2 style={headingStyle}>4. Acceptable Use</h2>
          <p>You agree not to:</p>
          <ul style={{ paddingLeft: '20px', marginTop: '6px' }}>
            <li>Install or run SDOES V3 on devices you do not own or lack explicit permission to manage.</li>
            <li>Use the software to violate applicable laws, harass others, or distribute malware.</li>
            <li>Reverse-engineer, redistribute, or republish official installers without written permission.</li>
          </ul>

          <h2 style={headingStyle}>5. Updates &amp; Modifications</h2>
          <p>
            SDOES V3 includes an auto-updater that checks for newer releases from <code>https://sdes-website.vercel.app/version.json</code>.
            We may update features, security checks, or these Terms at any time. Continued use after updates constitutes acceptance of the revised Terms.
          </p>

          <h2 style={headingStyle}>6. Disclaimer &amp; Limitation of Liability</h2>
          <p>
            SDOES V3 is provided <strong>&ldquo;as is&rdquo;</strong> and <strong>&ldquo;as available&rdquo;</strong> without warranties of any kind.
            To the maximum extent permitted by law, SDOES and its creator shall not be liable for any indirect, incidental, or consequential
            damages, including lost work from user-configured app closing rules, temporary downtime, or third-party service outages.
          </p>

          <h2 style={headingStyle}>7. Contact</h2>
          <p>
            Questions about these Terms or licensing? Contact:{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: '#06b6d4', fontWeight: 700 }}>{CONTACT_EMAIL}</a>.
          </p>

          <div style={{ marginTop: '28px', paddingTop: '16px', borderTop: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.1)'}`, fontSize: '12.5px', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <Link to="/privacy" style={{ color: '#22c55e', fontWeight: 700, textDecoration: 'none' }}>Read Privacy Policy →</Link>
            <Link to="/login" style={{ color: '#06b6d4', fontWeight: 700, textDecoration: 'none' }}>Sign In / Account →</Link>
          </div>
        </div>
      </article>
    </section>
  );
}
