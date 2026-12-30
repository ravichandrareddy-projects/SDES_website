import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import ScrollWords from '../components/ScrollWords';

const FAQS = [
  {
    q: 'Is SDOES free?',
    a: 'Yes. Early Access (v1) across Windows, macOS, Linux, Android, and the browser extension is completely free. There is no subscription wall, and Ego Coins are earned by keeping your schedule — never bought with money.',
  },
  {
    q: 'Do I need an internet connection? Does SDOES work offline?',
    a: 'SDOES is local-first: schedules, focus timers, reports, streaks, and app blocking work fully offline on your device. An account (Google or email via Supabase) is only used for website download verification and optional sign-in. Phone-to-laptop sync happens over your own local Wi-Fi via QR code.',
  },
  {
    q: 'Which platforms are available today?',
    a: 'Windows 10/11 (.exe v0.2.0), Linux Red Hat / RHEL / Fedora / openSUSE (.rpm), Linux Debian / Ubuntu (.deb), macOS (.command installer), Android 8.0+ (latest direct APK v1.8.0), and the browser extension (.zip v1.5.0). iOS is planned next.',
  },
  {
    q: 'How is SDOES different from normal timers or website blockers?',
    a: 'Most tools only count down or block a URL. SDOES combines desktop app enforcement, browser extension site blocking, automated daily schedules that open your apps, websites, and files in 1 click, streak tracking, and a 3D EGO Guardian — all local-first.',
  },
  {
    q: 'How does SDOES pause Instagram Reels and YouTube Shorts?',
    a: 'Install the SDOES desktop app alongside the browser extension. During active focus sessions, distracting feeds like Instagram and YouTube Shorts are paused until your timer completes, while approved study websites and channels can remain allowed.',
  },
  {
    q: 'How do I install SDOES on Red Hat (RHEL), Fedora, or Ubuntu Linux?',
    a: 'For RHEL, Fedora, or openSUSE, download SDES_V3_x86_64.rpm and run: sudo dnf install -y ./SDES_V3_x86_64.rpm (or sudo zypper install on openSUSE). For Debian, Ubuntu, or Mint, download SDES_V3_amd64.deb and run: sudo apt install -y ./SDES_V3_amd64.deb. Note: .deb packages do not install natively on RHEL.',
  },
  {
    q: 'Why does Windows/Edge say "SDES_V3_Setup.exe isn\'t commonly downloaded"?',
    a: 'New unsigned installers trigger Microsoft Defender SmartScreen until they build download reputation or receive a code-signing certificate / Microsoft Store listing. Always verify the download came from https://sdoes.indevs.in/ before choosing Keep anyway.',
  },
  {
    q: 'How do I install the browser extension manually?',
    a: 'Download the ZIP and extract it into a permanent folder. Open chrome://extensions (or edge://extensions / brave://extensions), turn on Developer Mode, click "Load unpacked" and select the extracted folder. Firefox can load manifest.firefox.json via about:debugging. Full steps are in the Setup Guide.',
  },
  {
    q: 'Is my data private? What does Google Sign-In access?',
    a: 'Yes. Schedules, focus reports, and rules stay locally on your device. If you choose Google Sign-In via Supabase Auth, only your email address and display name are accessed — zero Gmail, Drive, Calendar, or restricted Google API scopes. SDOES never records your screen, logs keystrokes, or generates AI images/NCII. Read the Privacy Policy for details.',
  },
  {
    q: 'How do automatic updates work?',
    a: 'SDOES desktop apps automatically check https://sdoes.indevs.in/version.json for new releases and download/install updates seamlessly with restart — no manual reinstalling needed.',
  },
  {
    q: 'What is the difference between desktop and Android?',
    a: 'The desktop agent is the full enforcement engine for your computer and browser: app and site blocking, 1-click workspace launching, schedules, EGO Guardian, and auto-updates. Android v1.8.0 brings App Shield, schedules, streaks, reports, and Ego Coins to your phone with local LAN sync.',
  },
  {
    q: 'How do I delete my account or request support?',
    a: 'You can uninstall SDOES or clear local data anytime on your device. To delete your Supabase account record, email sdoes141225@gmail.com from your registered email address and we will remove it promptly.',
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section faq" id="faq">
      <div className="wrap">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="section-head"
        >
          <div className="eyebrow">
            <span className="eyebrow__dot" /> Questions
          </div>
          <ScrollWords
            as="h2"
            className="section-title"
            chunks={[
              { text: 'Everything you' },
              { text: 'need to know.', className: 'grad-cyan' },
            ]}
          />
          <p className="section-lead">
            Still stuck? The <Link to="/setup" className="inline-link">Setup Guide</Link> has
            every manual step, or email{' '}
            <a href="mailto:sdoes141225@gmail.com" className="inline-link">
              sdoes141225@gmail.com
            </a>
            .
          </p>
        </motion.div>

        <div className="faq__list">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className={`faq__item ${isOpen ? 'faq__item--open' : ''}`}>
                <button
                  type="button"
                  className="faq__q"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span>{item.q}</span>
                  <Plus size={18} className="faq__icon" />
                </button>
                <AnimatePresence initial={false}>
                  {(
                    <motion.div
                      id={`faq-panel-${i}`}
                      aria-hidden={!isOpen}
                      initial={false}
                      animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                      className="faq__a-wrap"
                    >
                      <p className="faq__a">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
