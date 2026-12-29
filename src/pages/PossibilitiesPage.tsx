import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PossibilitiesPage() {
  return <main id="site-content" className="site-frame site-guide">
    <div className="site-guide-heading">
      <h1>SDES possibilities.</h1>
      <p>The SDES architecture showcase is in development. The current product tour covers scheduling, focus rules, EGO and reporting.</p>
      <div className="site-hero-actions">
        <Link className="site-button site-button-primary" to="/#sdes-main">Explore the system <ArrowUpRight size={16} aria-hidden="true" /></Link>
        <Link className="site-text-link" to="/#download-section">Get SDES <ArrowDown size={16} aria-hidden="true" /></Link>
      </div>
    </div>
  </main>;
}
