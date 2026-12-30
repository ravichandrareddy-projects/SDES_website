import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Download, Sparkles } from 'lucide-react';
import { BrandImg, WindowsLogo } from '../components/BrandIcon';
import { requestGatedDownload } from '../components/DownloadGateModal';
import ScrollWords from '../components/ScrollWords';

type VersionManifest = {
  version?: string;
  date?: string;
  notes?: string;
};

const FALLBACK_VERSION: VersionManifest = {
  version: '0.2.0',
  date: '2026-12-29',
  notes: 'SDOES desktop release.',
};

/** Set this to the live Play Store URL when the listing is approved. Empty = "coming soon". */
const PLAY_STORE_URL = '';

function formatDate(iso?: string) {
  if (!iso) return '';
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function DownloadSection() {
  const [manifest, setManifest] = useState<VersionManifest>(FALLBACK_VERSION);

  useEffect(() => {
    let alive = true;
    fetch('/version.json', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('no manifest'))))
      .then((data: VersionManifest) => {
        if (alive && data?.version) setManifest(data);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const desktopVersion = manifest.version || FALLBACK_VERSION.version;
  const androidLive = Boolean(PLAY_STORE_URL);

  return (
    <section className="section download" id="download">
      <div className="wrap">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="section-head"
        >
          <div className="eyebrow">
            <span className="eyebrow__dot" /> Acquire the system
          </div>
          <ScrollWords
            as="h2"
            className="section-title"
            chunks={[{ text: 'Get' }, { text: 'SDOES.', className: 'grad-cyan' }]}
          />
          <p className="section-lead">
            Direct downloads for every desktop — plus the browser extension. Pick your
            platform; desktop apps update themselves automatically.
          </p>
          <div className="dl-meta">
            <span className="pill">Desktop v{desktopVersion}</span>
            <span className="pill">Released {formatDate(manifest.date)}</span>
            <span className="pill">Android v1.8.0 · Direct APK</span>
            <span className="pill pill--green">Local-first · No forced account</span>
          </div>
        </motion.div>

        <div className="dl-grid">
          {/* 1 · Windows */}
          <motion.article
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="dl-card dl-card--featured"
            style={{ ['--accent' as string]: '#00e5ff' }}
          >
            <div className="dl-card__head">
              <span className="dl-logo">
                <WindowsLogo size={26} />
              </span>
              <div>
                <h3 className="dl-card__title">Windows</h3>
                <div className="dl-card__sub">Windows 10 / 11 · x64 installer</div>
              </div>
              <span className="dl-status dl-status--live">Available</span>
            </div>
            <p className="dl-card__desc">
              The full desktop enforcement agent — schedules, app &amp; site blocking, EGO
              Guardian, reports and automatic updates.
            </p>
            <div className="dl-card__actions">
              <a
                href="/SDES_V3_Setup.exe"
                download
                onClick={(e) => requestGatedDownload(e, '/SDES_V3_Setup.exe', 'Windows Installer (.exe)')}
                className="btn btn--primary"
              >
                <Download size={16} /> Download .exe
              </a>
              <Link to="/setup#windows" className="dl-card__link">
                Setup guide <ArrowRight size={14} />
              </Link>
            </div>
            <div className="dl-card__foot">
              <span>v{desktopVersion}</span>
              <span>25.3 MB</span>
              <span>.exe · NSIS installer</span>
            </div>
          </motion.article>

          {/* 2 · macOS */}
          <motion.article
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="dl-card dl-card--hero"
            style={{ ['--accent' as string]: '#a78bfa' }}
          >
            <div className="dl-card__head">
              <span className="dl-logo">
                <BrandImg name="apple" size={26} />
              </span>
              <div>
                <h3 className="dl-card__title">macOS</h3>
                <div className="dl-card__sub">Apple Silicon &amp; Intel · installer script</div>
              </div>
              <span className="dl-status dl-status--live">Available</span>
            </div>
            <p className="dl-card__desc">
              Installer script that places SDOES.app into /Applications — uses the prebuilt DMG
              when published, or builds locally with Xcode tools.
            </p>
            <div className="dl-card__actions">
              <a
                href="/install-sdes-mac.command"
                download
                onClick={(e) => requestGatedDownload(e, '/install-sdes-mac.command', 'macOS Installer (.command)')}
                className="btn btn--ghost btn--sm"
              >
                <Download size={14} /> Download installer
              </a>
              <Link to="/setup#macos" className="dl-card__link">
                Setup guide <ArrowRight size={13} />
              </Link>
            </div>
            <div className="dl-card__foot">
              <span>v{desktopVersion}</span>
              <span>Universal</span>
              <span>.command installer</span>
            </div>
          </motion.article>

          {/* 3 · Linux */}
          <motion.article
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="dl-card"
            style={{ ['--accent' as string]: '#ffb020' }}
          >
            <div className="dl-card__head">
              <span className="dl-logo">
                <BrandImg name="linux" size={26} />
              </span>
              <div>
                <h3 className="dl-card__title">Linux</h3>
                <div className="dl-card__sub">Red Hat (RHEL) · Fedora · openSUSE · Debian · Ubuntu</div>
              </div>
            </div>
            <p className="dl-card__desc">
              Native 64-bit packages with dedicated install commands for .rpm (RHEL / Fedora / openSUSE) and .deb (Debian / Ubuntu).
            </p>
            <div className="dl-card__actions dl-card__actions--stack">
              <a
                href="/SDES_V3_x86_64.rpm"
                download
                onClick={(e) => requestGatedDownload(e, '/SDES_V3_x86_64.rpm', 'Linux RHEL / Fedora (.rpm)')}
                className="btn btn--ghost btn--sm"
              >
                <Download size={14} /> .rpm (RHEL / Fedora / openSUSE) · 34.0 MB
              </a>
              <a
                href="/SDES_V3_amd64.deb"
                download
                onClick={(e) => requestGatedDownload(e, '/SDES_V3_amd64.deb', 'Linux Debian / Ubuntu (.deb)')}
                className="btn btn--ghost btn--sm"
              >
                <Download size={14} /> .deb (Debian / Ubuntu) · 34.0 MB
              </a>
            </div>
            <div className="dl-card__foot">
              <span>v{desktopVersion}</span>
              <Link to="/setup#linux" className="dl-card__link">
                Install commands <ArrowRight size={13} />
              </Link>
            </div>
          </motion.article>

          {/* 4 · Android — Latest Direct APK */}
          <motion.article
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="dl-card"
            style={{ ['--accent' as string]: '#2bff88' }}
          >
            <div className="dl-card__head">
              <span className="dl-logo">
                <BrandImg name="android" size={26} />
              </span>
              <div>
                <h3 className="dl-card__title">Android</h3>
                <div className="dl-card__sub">Latest APK · Android 8.0+</div>
              </div>
              <span className="dl-status dl-status--live">Available</span>
            </div>
            <p className="dl-card__desc">
              The latest SDOES Android app — App Shield, schedules, streaks, reports, Ego Coins
              and 3D guardians right in your pocket.
            </p>
            <div className="dl-card__actions">
              {androidLive ? (
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--primary btn--green"
                >
                  <BrandImg name="googleplay" size={16} /> Get it on Google Play
                </a>
              ) : (
                <a
                  href="/sdoes-android.apk"
                  download
                  onClick={(e) => requestGatedDownload(e, '/sdoes-android.apk', 'Android App (.apk)')}
                  className="btn btn--primary btn--sm"
                >
                  <Download size={14} /> Download APK
                </a>
              )}
              <Link to="/setup#android" className="dl-card__link">
                Setup guide <ArrowRight size={13} />
              </Link>
            </div>
            <div className="dl-card__foot">
              <span>v1.8.0</span>
              <span>69.5 MB</span>
              <span>Latest .apk</span>
            </div>
          </motion.article>

          {/* 5 · Browser Extension */}
          <motion.article
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="dl-card"
            style={{ ['--accent' as string]: '#ff2d55' }}
          >
            <div className="dl-card__head">
              <span className="dl-logo">
                <BrandImg name="googlechrome" size={26} />
              </span>
              <div>
                <h3 className="dl-card__title">Browser Extension</h3>
                <div className="dl-card__sub">Chrome · Edge · Brave · Firefox</div>
              </div>
              <span className="dl-status dl-status--manual">Manual v1</span>
            </div>
            <p className="dl-card__desc">
              The cross-browser web enforcer. Store listing isn&apos;t live yet — for v1,
              install it manually in under a minute.
            </p>
            <div className="dl-card__actions">
              <a
                href="/sdes-browser-extension.zip"
                download
                onClick={(e) => requestGatedDownload(e, '/sdes-browser-extension.zip', 'Browser Extension (.zip)')}
                className="btn btn--ghost btn--sm"
              >
                <Download size={14} /> Download .zip
              </a>
              <Link to="/setup#extension" className="dl-card__link">
                Manual install steps <ArrowRight size={13} />
              </Link>
            </div>
            <div className="dl-card__foot">
              <span>v1.5.0</span>
              <span>382 KB</span>
              <span>Load unpacked</span>
            </div>
          </motion.article>
        </div>

        {/* iOS strip */}
        <div className="dl-ios">
          <BrandImg name="apple" size={18} />
          <div>
            <strong>iOS — coming soon.</strong> In development; needs an Xcode build and Apple
            Family Controls approval. Android is also on its way to Google Play.
          </div>
          <span className="dl-status dl-status--soon">Soon</span>
        </div>

        {/* v1 manual setup callout */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="setup-strip"
        >
          <div className="setup-strip__copy">
            <span className="setup-strip__badge">
              <Sparkles size={13} /> Version 1 — manual install
            </span>
            <h3>The desktop apps install in minutes. The browser extension loads manually for now.</h3>
            <p>
              Windows, macOS and Linux installers are ready above, and the browser extension is
              distributed directly while its store listing is in progress. Follow the
              step-by-step guide to install and configure SDOES on your platforms.
            </p>
            <Link to="/setup" className="btn btn--primary">
              Open the Setup Guide <ArrowRight size={16} />
            </Link>
          </div>
          <div className="setup-steps">
            {[
              { n: '01', t: 'Download', d: 'Pick your platform and grab the installer, package or extension.' },
              { n: '02', t: 'Install', d: 'Run the installer or load the browser extension unpacked.' },
              { n: '03', t: 'Enforce', d: 'Grant permissions, set your schedule and start enforcing.' },
            ].map((s) => (
              <div key={s.n} className="setup-step">
                <span className="setup-step__num">{s.n}</span>
                <div>
                  <strong>{s.t}</strong>
                  <span>{s.d}</span>
                </div>
                <Check size={15} className="setup-step__check" />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
