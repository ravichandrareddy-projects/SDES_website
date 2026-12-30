import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowLeft } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import SdesWordmark from '../components/SdesWordmark';

const UPDATED_DATE = 'December 30, 2026';
const CONTACT_EMAIL = 'valtoyreddy@gmail.com';

export default function PrivacyPolicyPage() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  useEffect(() => {
    document.title = 'Privacy Policy — SDOES V3';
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
            <ShieldCheck size={24} color="#22c55e" />
            <span style={{ fontSize: '11.5px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#22c55e', fontFamily: "'JetBrains Mono', monospace" }}>
              Privacy Policy
            </span>
          </div>
          <h1 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 900, margin: '0 0 8px', color: isDark ? '#fff' : '#0f172a' }}>
            <SdesWordmark /> V3 Privacy Policy
          </h1>
          <p style={{ margin: '0 0 18px', fontSize: '13px', color: isDark ? '#94a3b8' : '#64748b' }}>
            Effective date: {UPDATED_DATE} · Strict · Discipline · Obsessed · Ego · System
          </p>

          <p>
            SDOES V3 (&ldquo;SDOES&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;) is built as a local-first focus and discipline enforcement application.
            This Privacy Policy explains what information is collected when you visit <strong>sdes-website.vercel.app</strong>, sign in with an account,
            or use the SDOES V3 desktop, browser extension, or mobile companion apps.
          </p>

          <h2 style={headingStyle}>1. Account &amp; Authentication Data</h2>
          <p>
            When you sign in or create an account using <strong>Supabase Authentication</strong> (via <em>Continue with Google</em> or Email/Password),
            we process only basic account identity data:
          </p>
          <ul style={{ paddingLeft: '20px', marginTop: '6px' }}>
            <li>Email address</li>
            <li>Display name / full name (provided by you or your Google profile)</li>
            <li>Unique user ID and authentication provider (Google or Email)</li>
          </ul>
          <p style={{ marginTop: '8px' }}>
            Desktop sign-in opens your default web browser and returns the session token locally via a temporary loopback address
            (<code>127.0.0.1</code>) protected by a random one-time security state token.
          </p>

          <h2 style={headingStyle}>2. Local-First Desktop &amp; Extension Data</h2>
          <p>
            Your schedules, focus sessions, app rules, website allowlists/blocklists, and focus history are stored locally on your device
            in SQLite. Passwords and optional AI API keys are protected locally using Argon2 hashing and your operating system&apos;s secure store.
            The SDOES browser extension communicates solely with your local desktop app over <code>127.0.0.1:4721</code>.
          </p>

          <h2 style={headingStyle}>3. Local Focus Monitoring (What We Do NOT Collect)</h2>
          <p>
            To enforce focus rules you configure, SDOES V3 inspects running process names and the active foreground window title locally
            on your computer. Depending on your <strong>Settings &gt; Focus Engine</strong> preference, blocked apps are either closed
            (<em>Close app</em>) or covered with an overlay (<em>Block app</em>).
          </p>
          <p style={{ marginTop: '8px' }}>
            <strong>We do NOT:</strong> sell or rent personal data, run third-party advertising trackers, record your screen, capture screenshots,
            or log your keystrokes.
          </p>

          <h2 style={headingStyle}>4. Optional Third-Party Services</h2>
          <ul style={{ paddingLeft: '20px', marginTop: '6px' }}>
            <li><strong>Supabase:</strong> Handles user authentication and account management securely over HTTPS.</li>
            <li><strong>Google OAuth:</strong> Used only when you choose <em>Continue with Google</em>. Subject to Google&apos;s Privacy Policy.</li>
            <li><strong>BYOK AI Providers:</strong> If you supply your own API key (e.g., OpenAI, Gemini, Groq, Anthropic, OpenRouter) or copy prompts manually to an external LLM, only the data you submit is sent to that provider.</li>
            <li><strong>Auto-Updater:</strong> The desktop app checks <code>https://sdes-website.vercel.app/version.json</code> for new releases and does not transmit personal files.</li>
          </ul>

          <h2 style={headingStyle}>5. Data Retention, Control &amp; Deletion</h2>
          <p>
            You can pause rules, clear local data, sign out, or uninstall SDOES V3 anytime through your operating system settings.
            To request deletion of your Supabase account and associated email/profile record, email{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: '#22c55e', fontWeight: 700 }}>{CONTACT_EMAIL}</a>{' '}
            from your registered email address and we will delete it promptly.
          </p>

          <h2 style={headingStyle}>6. Children&apos;s Privacy</h2>
          <p>
            SDOES V3 is not directed to children under 13, and we do not knowingly collect personal information from children under 13.
          </p>

          <h2 style={headingStyle}>7. Changes &amp; Contact</h2>
          <p>
            We may update this Privacy Policy as SDOES V3 evolves. Material updates will be reflected on this page with an updated effective date.
            For any privacy questions, contact:{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: '#22c55e', fontWeight: 700 }}>{CONTACT_EMAIL}</a>.
          </p>

          <div style={{ marginTop: '28px', paddingTop: '16px', borderTop: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.1)'}`, fontSize: '12.5px', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <Link to="/terms" style={{ color: '#06b6d4', fontWeight: 700, textDecoration: 'none' }}>View Terms &amp; Conditions →</Link>
            <Link to="/login" style={{ color: '#22c55e', fontWeight: 700, textDecoration: 'none' }}>Sign In / Account →</Link>
          </div>
        </div>
      </article>
    </section>
  );
}
