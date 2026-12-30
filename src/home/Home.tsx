import { Link } from 'react-router-dom';
import Hero from './Hero';
import Creed from './Creed';
import Dream from './Dream';
import SystemStory from './SystemStory';
import Features from './Features';
import DownloadSection from './DownloadSection';
import Faq from './Faq';

export default function Home() {
  return (
    <>
      <Hero />
      <Creed />
      <Dream />
      <SystemStory />
      <Features />
      <DownloadSection />

      {/* Google APIs Terms & App Purpose Compliance */}
      <section className="section" id="about-compliance" style={{ paddingTop: '24px', paddingBottom: '48px' }}>
        <div className="wrap">
          <div className="dream__quote" style={{ maxWidth: '960px', margin: '0 auto', textAlign: 'left', padding: 'clamp(22px, 3vw, 34px)' }}>
            <div style={{ textAlign: 'center', marginBottom: '18px' }}>
              <div className="eyebrow">
                <span className="eyebrow__dot" /> App Purpose &amp; Google Sign-In
              </div>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.45rem, 2.8vw, 2rem)', marginTop: '10px' }}>
                About SDOES &amp; Data Safety
              </h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '16px', fontSize: '13.5px', lineHeight: 1.7, color: 'var(--muted)' }}>
              <div>
                <strong style={{ color: '#fff', display: 'block', marginBottom: '4px' }}>What SDOES Does</strong>
                Voluntary, local-first personal productivity, study scheduling, and focus timer software for Windows, Linux, macOS, browsers, and Android.
              </div>
              <div>
                <strong style={{ color: '#fff', display: 'block', marginBottom: '4px' }}>Google Sign-In Usage</strong>
                Used strictly for optional account authentication (email &amp; display name via Supabase). No Gmail, Drive, Calendar, or restricted Google API scopes.
              </div>
              <div>
                <strong style={{ color: '#fff', display: 'block', marginBottom: '4px' }}>Google APIs Compliance</strong>
                SDOES does not generate, edit, host, or process images, videos, or AI-generated non-consensual intimate imagery (NCII).
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '18px', flexWrap: 'wrap', marginTop: '18px', fontSize: '12.5px', fontWeight: 600 }}>
              <Link to="/privacy" className="inline-link">Privacy Policy</Link>
              <Link to="/terms" className="inline-link">Terms &amp; Conditions</Link>
              <a href="mailto:sdoes141225@gmail.com" className="inline-link">sdoes141225@gmail.com</a>
            </div>
          </div>
        </div>
      </section>

      <Faq />
    </>
  );
}
