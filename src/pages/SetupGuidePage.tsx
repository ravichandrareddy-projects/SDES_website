import { useState } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Download,
  Puzzle,
  ShieldCheck,
  Smartphone,
  Wifi,
  AlertTriangle,
  Monitor,
} from 'lucide-react';
import { BrandImg, WindowsLogo } from '../components/BrandIcon';
import { requestGatedDownload } from '../components/DownloadGateModal';

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button type="button" className="command__btn" onClick={copy} aria-label="Copy command">
      {copied ? <Check size={14} /> : <Copy size={14} />}
      {copied ? 'Copied' : 'Copy'}
    </button>
  );
}

function Command({ children }: { children: string }) {
  return (
    <div className="command">
      <code>{children}</code>
      <CopyButton text={children} />
    </div>
  );
}

function Step({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <div className="step">
      <span className="step__num">{n}</span>
      <div className="step__body">
        <div className="step__title">{title}</div>
        <div className="step__text">{children}</div>
      </div>
    </div>
  );
}

const NAV = [
  { id: 'downloads', label: 'Quick downloads' },
  { id: 'windows', label: 'Windows' },
  { id: 'linux', label: 'Linux' },
  { id: 'macos', label: 'macOS' },
  { id: 'extension', label: 'Browser extension' },
  { id: 'android', label: 'Android' },
  { id: 'first-run', label: 'First run & activation' },
  { id: 'sync', label: 'Phone + laptop sync' },
  { id: 'troubleshooting', label: 'Troubleshooting' },
];

export default function SetupGuidePage() {
  return (
    <div className="page">
      <div className="wrap">
        {/* Hero */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="page__hero"
        >
          <div className="eyebrow">
            <span className="eyebrow__dot" /> Integration &amp; Setup Guide
          </div>
          <h1 className="page__title">
            Install SDOES <span className="grad-cyan">the right way.</span>
          </h1>
          <p className="page__lead">
            Version 1 ships manually while store listings are in progress. Follow the steps for
            your platform — desktop agent, browser extension and early Android access — then
            start enforcing.
          </p>
          <div className="page__hero-actions">
            <a
              href="/SDES_V3_Setup.exe"
              download
              onClick={(e) => requestGatedDownload(e, '/SDES_V3_Setup.exe', 'Windows Installer (.exe)')}
              className="btn btn--primary"
            >
              <WindowsLogo size={16} /> Download for Windows
            </a>
            <Link to="/" className="btn btn--ghost">
              <ArrowLeft size={15} /> Back to home
            </Link>
          </div>
        </motion.header>

        {/* Quick downloads */}
        <section id="downloads" className="setup-block">
          <div className="setup-block__head">
            <span className="setup-block__num">00</span>
            <h2>Quick downloads</h2>
          </div>
          <div className="dl-quick">
            {[
              { name: 'Windows installer', meta: 'v0.2.0 · .exe · 25.3 MB', href: '/SDES_V3_Setup.exe', icon: <WindowsLogo size={20} /> },
              { name: 'macOS installer script', meta: 'Apple Silicon & Intel · .command', href: '/install-sdes-mac.command', icon: <BrandImg name="apple" size={20} /> },
              { name: 'Linux (.rpm)', meta: 'Red Hat (RHEL) / Fedora / openSUSE · 34.0 MB', href: '/SDES_V3_x86_64.rpm', icon: <BrandImg name="linux" size={20} /> },
              { name: 'Linux (.deb)', meta: 'Debian / Ubuntu · 34.0 MB', href: '/SDES_V3_amd64.deb', icon: <BrandImg name="linux" size={20} /> },
              { name: 'Android app — early access', meta: 'Manual APK · v1.8.0 · Google Play soon', href: '/sdoes-android.apk', icon: <Smartphone size={20} /> },
              { name: 'Browser extension', meta: 'v1.5.0 · .zip · 382 KB', href: '/sdes-browser-extension.zip', icon: <Puzzle size={20} /> },
            ].map((d) => (
              <a
                key={d.name}
                href={d.href}
                download
                onClick={(e) => requestGatedDownload(e, d.href, d.name)}
                className="dl-quick__item"
              >
                <span className="dl-quick__icon">{d.icon}</span>
                <span>
                  <strong>{d.name}</strong>
                  <em>{d.meta}</em>
                </span>
                <Download size={16} className="dl-quick__dl" />
              </a>
            ))}
          </div>
        </section>

        <div className="setup-layout">
          {/* Sidebar nav */}
          <aside className="setup-nav" aria-label="Guide sections">
            <div className="setup-nav__title">On this page</div>
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="setup-nav__link">
                {n.label}
              </a>
            ))}
          </aside>

          <div className="setup-main">
            {/* Windows */}
            <section id="windows" className="setup-block">
              <div className="setup-block__head">
                <span className="setup-block__num">
                  <Monitor size={18} />
                </span>
                <h2>Windows 10 / 11</h2>
              </div>
              <Step n="1" title="Download the installer">
                Grab <strong>SDES_V3_Setup.exe</strong> (25.3 MB) using the button above.
              </Step>
              <Step n="2" title="Run as administrator">
                Double-click the installer. If Windows SmartScreen appears, choose{' '}
                <strong>More info → Run anyway</strong>. Approve the Administrator prompt —
                elevated access is required for process and host enforcement.
              </Step>
              <Step n="3" title="Finish onboarding and keep it running">
                Launch SDOES from the Start menu, complete the short onboarding, and leave it
                running in the system tray. Updates are delivered automatically through the
                in-app updater.
              </Step>
              <div className="callout callout--info">
                <ShieldCheck size={16} />
                <span>
                  SDOES is local-first: your schedule, timers and reports never leave your
                  device. Signing in is optional.
                </span>
              </div>
            </section>

            {/* Linux */}
            <section id="linux" className="setup-block">
              <div className="setup-block__head">
                <span className="setup-block__num">
                  <BrandImg name="linux" size={18} />
                </span>
                <h2>Linux</h2>
              </div>
              <p className="setup-p">
                Download the package for your distribution, then install it from a terminal.
              </p>
              <div className="setup-subhead">Debian · Ubuntu · Mint · Pop!_OS</div>
              <Step n="1" title="Download SDES_V3_amd64.deb">
                Use the quick download above or the Linux card on the home page.
              </Step>
              <Step n="2" title="Install the package">
                <Command>sudo apt install -y ./SDES_V3_amd64.deb</Command>
              </Step>
              <div className="setup-subhead">Fedora · RHEL · openSUSE</div>
              <Step n="1" title="Download SDES_V3_x86_64.rpm">
                Use the quick download above.
              </Step>
              <Step n="2" title="Install the package">
                <Command>sudo dnf install -y ./SDES_V3_x86_64.rpm</Command>
                <p className="step__or">or on openSUSE:</p>
                <Command>sudo zypper install -y ./SDES_V3_x86_64.rpm</Command>
              </Step>
              <Step n="3" title="Launch SDOES">
                Open <strong>SDOES</strong> from your application menu and leave the agent
                running in the background.
              </Step>
            </section>

            {/* macOS */}
            <section id="macos" className="setup-block">
              <div className="setup-block__head">
                <span className="setup-block__num">
                  <BrandImg name="apple" size={18} />
                </span>
                <h2>macOS</h2>
              </div>
              <Step n="1" title="Download install-sdes-mac.command">
                The installer script checks for the prebuilt DMG, mounts it and copies{' '}
                <strong>SDOES.app</strong> into <strong>/Applications</strong>. If no DMG is
                published yet, it falls back to a local build (requires Xcode Command Line
                Tools).
              </Step>
              <Step n="2" title="Run the installer from Terminal">
                <Command>chmod +x install-sdes-mac.command &amp;&amp; ./install-sdes-mac.command</Command>
              </Step>
              <Step n="3" title="Allow it past Gatekeeper if prompted">
                Open <strong>System Settings → Privacy &amp; Security</strong> and choose{' '}
                <strong>Open Anyway</strong> for the script or SDOES.app.
              </Step>
              <div className="callout callout--warn">
                <AlertTriangle size={16} />
                <span>
                  The macOS DMG is not published on the site yet — the script will tell you if
                  a local build is required. Windows and Linux are fully packaged today.
                </span>
              </div>
            </section>

            {/* Browser extension */}
            <section id="extension" className="setup-block">
              <div className="setup-block__head">
                <span className="setup-block__num">
                  <Puzzle size={18} />
                </span>
                <h2>Browser extension — manual install (v1)</h2>
              </div>
              <p className="setup-p">
                The Chrome Web Store and Firefox Add-ons listings are not live yet. For version
                1, load the extension unpacked. This takes about a minute.
              </p>
              <Step n="1" title="Download and extract the ZIP">
                Download <strong>sdes-browser-extension.zip</strong> and extract it into a{' '}
                <strong>permanent folder</strong> such as{' '}
                <code>C:\SDOES\Extension</code> or <code>~/SDOES/extension</code>. Do not
                delete this folder afterwards — the browser loads the extension from it.
              </Step>
              <Step n="2" title="Open your browser's extensions page">
                Chrome, Edge, Brave or Opera: go to <code>chrome://extensions/</code> (or{' '}
                <code>edge://extensions/</code>, <code>brave://extensions/</code>).
              </Step>
              <Step n="3" title="Enable Developer Mode">
                Toggle <strong>Developer mode</strong> ON — usually in the top-right corner.
              </Step>
              <Step n="4" title="Load the unpacked folder">
                Click <strong>Load unpacked</strong> and select the extracted{' '}
                <code>sdes-browser-extension</code> folder (the one containing{' '}
                <code>manifest.json</code>).
              </Step>
              <Step n="5" title="Pin it to the toolbar">
                Pin the extension so it stays active. Keep the extracted folder intact so the
                browser retains it across restarts.
              </Step>
              <div className="setup-subhead">Firefox</div>
              <p className="setup-p">
                Open <code>about:debugging#/runtime/this-firefox</code> →{' '}
                <strong>Load Temporary Add-on…</strong> → choose{' '}
                <code>manifest.firefox.json</code> inside the extracted folder. Temporary
                add-ons are removed when Firefox closes; the signed Firefox listing is planned
                for a later release.
              </p>
              <div className="callout callout--info">
                <ShieldCheck size={16} />
                <span>
                  Never leave the extension inside a temporary Downloads folder that gets
                  cleaned automatically — Chrome will drop it. Move it somewhere permanent
                  first.
                </span>
              </div>
            </section>

            {/* Android */}
            <section id="android" className="setup-block">
              <div className="setup-block__head">
                <span className="setup-block__num">
                  <Smartphone size={18} />
                </span>
                <h2>Android — early access APK (Google Play coming soon)</h2>
              </div>
              <p className="setup-p">
                SDOES for Android is on its way to Google Play — the listing isn’t live yet. Until
                then, this guide keeps the v1 manual APK install available for early access.
              </p>
              <Step n="1" title="Download the APK">
                Download <strong>sdoes-android.apk</strong> (v1.8.0, 69.5 MB) from the quick
                downloads above. When the Google Play listing goes live, this section will switch
                to the Play Store install.
              </Step>
              <Step n="2" title="Allow installing unknown apps">
                When you open the downloaded file, Android may block it. Tap{' '}
                <strong>Settings</strong> → allow <strong>Install unknown apps</strong> for the
                browser or file manager you are using, then go back and install.
              </Step>
              <Step n="3" title="Open SDOES and choose your mode">
                First launch asks <strong>Why use SDOES?</strong> Pick{' '}
                <strong>Social media control</strong> (pause distracting apps for 15 / 30 / 60 /
                120 minutes) or <strong>Goals &amp; discipline</strong> (schedules, focus
                sessions, score, streak and goals).
              </Step>
              <Step n="4" title="Grant the required permissions">
                <ul className="step__list">
                  <li>
                    <strong>Usage access</strong> — Settings → Apps → Special app access →
                    Usage access → SDOES → Allow.
                  </li>
                  <li>
                    <strong>Display over other apps</strong> — Settings → Apps → Special app
                    access → Display over other apps → SDOES → Allow.
                  </li>
                  <li>
                    <strong>Notifications</strong> and <strong>Alarms &amp; reminders</strong>{' '}
                    — allow both so scheduled sessions start on time.
                  </li>
                </ul>
              </Step>
              <Step n="5" title="Pick a guardian (optional)">
                Go to <strong>More → Ego</strong>, choose a guardian and save. Turn on{' '}
                <strong>Animate on block</strong> for the 3D attack animation. Guardians run
                locally with WebGL and fall back to 2D when 3D isn&apos;t available.
              </Step>
              <div className="callout callout--warn">
                <AlertTriangle size={16} />
                <span>
                  Android may defer reminders during deep sleep, and force-stopping SDOES in
                  system settings prevents background work until you reopen it. Keep the app
                  running and leave battery optimization off for SDOES.
                </span>
              </div>
            </section>

            {/* First run */}
            <section id="first-run" className="setup-block">
              <div className="setup-block__head">
                <span className="setup-block__num">
                  <Download size={18} />
                </span>
                <h2>First run &amp; activation</h2>
              </div>
              <Step n="1" title="Build your schedule">
                On Android: tap a day, then <strong>Add session</strong> to schedule it. On
                desktop: create focus sessions in the Schedule view. Save a session at least 5
                minutes ahead to receive its reminder.
              </Step>
              <Step n="2" title="Choose what gets blocked">
                <strong>App Shield</strong> supplies the default blocked-app selection. A
                session-specific selection overrides it. On Android, a closed padlock marks an
                explicit always-on rule, independent of timers.
              </Step>
              <Step n="3" title="Start enforcing">
                Press <strong>Start</strong> / <strong>Start Enforcement</strong>. Blocked apps
                are intercepted by the shield and restricted sites are closed by the browser
                enforcer. The timer keeps running even if you leave the app.
              </Step>
              <Step n="4" title="Read your results">
                <strong>View reports</strong> shows session status, focused time and a 0–100
                score. Fire marks 94–100% completion, green 50–93%, yellow less than half. A
                closed day at 94%+ earns 3 Ego Coins; 50–93% earns 2.
              </Step>
            </section>

            {/* Sync */}
            <section id="sync" className="setup-block">
              <div className="setup-block__head">
                <span className="setup-block__num">
                  <Wifi size={18} />
                </span>
                <h2>Pairing phone + laptop (local sync)</h2>
              </div>
              <Step n="1" title="Use the same trusted Wi-Fi network">
                Phone and laptop must be on the same private network. No cloud account is
                required for pairing.
              </Step>
              <Step n="2" title="Show the QR code on desktop">
                Open <strong>Mobile Companion</strong> in SDOES Desktop and show the pairing QR
                code. On the phone choose <strong>Phone + laptop</strong> and scan it. Manual
                IP, port and token entry is also available.
              </Step>
              <Step n="3" title="Sync your plan">
                The phone fetches the desktop day plan and live session while sharing blocking
                status. Use <strong>Send today&apos;s plan to laptop</strong> to review and
                append upcoming phone sessions ending today. Reopen pairing from{' '}
                <strong>More → Laptop connection</strong> at any time.
              </Step>
              <div className="callout callout--info">
                <ShieldCheck size={16} />
                <span>
                  The LAN transport uses HTTP on port 4721. Use it only on a private, trusted
                  network, and keep your pairing token private.
                </span>
              </div>
            </section>

            {/* Troubleshooting */}
            <section id="troubleshooting" className="setup-block">
              <div className="setup-block__head">
                <span className="setup-block__num">
                  <AlertTriangle size={18} />
                </span>
                <h2>Troubleshooting</h2>
              </div>
              <div className="trouble-grid">
                <div className="trouble">
                  <strong>My browser extension disappeared after restarting</strong>
                  <span>
                    The extracted folder was moved or deleted. Extract the ZIP to a permanent
                    location and load it unpacked again.
                  </span>
                </div>
                <div className="trouble">
                  <strong>Android blocking isn&apos;t triggering</strong>
                  <span>
                    Confirm Usage access and Display over other apps are granted, notifications
                    are allowed, and SDOES hasn&apos;t been force-stopped.
                  </span>
                </div>
                <div className="trouble">
                  <strong>A scheduled session started late</strong>
                  <span>
                    Android can defer alarms during deep sleep. Allow Alarms &amp; reminders
                    and disable battery optimization for SDOES.
                  </span>
                </div>
                <div className="trouble">
                  <strong>Windows or macOS warns about the installer</strong>
                  <span>
                    Windows: More info → Run anyway. macOS: System Settings → Privacy &amp;
                    Security → Open Anyway.
                  </span>
                </div>
              </div>
              <div className="callout callout--info">
                <ShieldCheck size={16} />
                <span>
                  Still stuck? Email{' '}
                  <a href="mailto:sdoes141225@gmail.com" className="inline-link">
                    sdoes141225@gmail.com
                  </a>{' '}
                  with your OS and the step that failed.
                </span>
              </div>
            </section>

            <div className="setup-end">
              <p>Ready to enforce your goals with SDOES?</p>
              <div className="setup-end__actions">
                <a href="/#download" className="btn btn--primary">
                  <Download size={16} /> Download SDOES
                </a>
                <Link to="/" className="btn btn--ghost">
                  Back to home <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
