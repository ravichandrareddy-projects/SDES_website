import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import ScrollWords from '../components/ScrollWords';

const FAQS = [
  {
    q: 'Is SDOES free?',
    a: 'Yes. The Windows, macOS and Linux apps, the browser extension and the upcoming Android app are all free. There is no subscription wall, and Ego Coins are earned by keeping your schedule — never bought with money.',
  },
  {
    q: 'Do I need an account or an internet connection?',
    a: 'No. SDOES is local-first: schedules, timers, reports and blocking work fully offline. An account (Google or email via Supabase) is optional. Pairing your phone with your laptop happens over your own trusted Wi-Fi using a QR code.',
  },
  {
    q: 'Which platforms are available today?',
    a: 'Windows 10/11 (.exe), macOS (.command installer), Linux (.deb and .rpm) and the browser extension (.zip). SDOES for Android is coming soon to the Google Play Store, and iOS is in development.',
  },
  {
    q: 'How do I install the browser extension manually?',
    a: 'Download the ZIP and extract it into a permanent folder. Open chrome://extensions (or edge://extensions / brave://extensions), turn on Developer Mode, click "Load unpacked" and select the extracted folder. Firefox can load manifest.firefox.json via about:debugging. Full steps are in the Setup Guide.',
  },
  {
    q: 'When will SDOES be on Google Play?',
    a: 'SDOES for Android is being prepared for the Google Play Store. The listing is not live yet — the Android card in the download section will switch to a live “Get it on Google Play” button as soon as the app is approved.',
  },
  {
    q: 'Is my data private?',
    a: 'Yes. Schedules, focus reports and preferences stay on your device. If you choose Google Sign-In, only your email address and display name are shared through Supabase Auth — no Gmail, Drive or Calendar access. Read the Privacy Policy for details.',
  },
  {
    q: 'What is the difference between desktop and mobile?',
    a: 'The desktop agent is the full enforcement engine for your computer and browser: app and site blocking, schedules, EGO Guardian and auto-updates. Android brings App Shield, schedules, streaks, reports, Ego Coins and 3D guardians to your phone, and can sync plans with the desktop over your local network.',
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
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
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
