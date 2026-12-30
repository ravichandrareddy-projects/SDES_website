import { motion } from 'framer-motion';
import ScrollWords from '../components/ScrollWords';
import {
  ShieldCheck,
  CalendarClock,
  Globe,
  BarChart3,
  Coins,
  WifiOff,
  Puzzle,
  RefreshCw,
} from 'lucide-react';

const FEATURES = [
  {
    icon: ShieldCheck,
    color: '#ff2d55',
    title: 'EGO Shield & 3D Guardians',
    text: 'When a blocked app tries to open, the EGO Guardian intercepts it — a full-body 3D Reaper that slices the distraction away. Reaper, Astra, Kitsune, Volt and Nova are all included, rendered locally with WebGL.',
    tag: 'Signatures',
    size: 'lg',
  },
  {
    icon: CalendarClock,
    color: '#00e5ff',
    title: 'Smart schedules that run themselves',
    text: 'Plan sessions once. SDOES loads your day, fires start and end alarms, and keeps a 0–100 focus score for every session.',
    tag: 'Enforcement',
    size: 'lg',
  },
  {
    icon: Globe,
    color: '#ffb020',
    title: 'App & website blocker',
    text: 'Block distracting apps on Android and desktop, and block sites across Chrome, Edge, Brave and Firefox with the browser enforcer.',
    tag: 'Blocking',
  },
  {
    icon: BarChart3,
    color: '#a78bfa',
    title: 'Reports, streaks & daily history',
    text: 'Your last 30 session reports stay on your device. Fire marks 94–100% completion, green 50–93%, and every closed day adds to your streak.',
    tag: 'Progress',
  },
  {
    icon: Coins,
    color: '#ffb020',
    title: 'Ego Coins & unlocks',
    text: 'High-score days earn Ego Coins. Spend them on themes and shields — earned by discipline, not bought with money.',
    tag: 'Rewards',
  },
  {
    icon: WifiOff,
    color: '#2bff88',
    title: 'Local-first by architecture',
    text: 'No account required. No cloud dependency. Your schedule and reports live on your device. Pair phone + laptop over trusted Wi-Fi with a QR code.',
    tag: 'Privacy',
  },
  {
    icon: Puzzle,
    color: '#00e5ff',
    title: 'Browser enforcer extension',
    text: 'A lightweight cross-browser extension that closes distracting sites with zero lag and syncs with the desktop agent.',
    tag: 'Browser',
  },
  {
    icon: RefreshCw,
    color: '#8b5cf6',
    title: 'Auto-updating desktop agent',
    text: 'Windows, Linux and macOS builds check the release manifest and update themselves — so your enforcement layer never falls behind.',
    tag: 'Desktop',
  },
];

export default function Features() {
  return (
    <section className="section features" id="features">
      <div className="wrap">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="section-head"
        >
          <div className="eyebrow">
            <span className="eyebrow__dot" /> What&apos;s inside
          </div>
          <ScrollWords
            as="h2"
            className="section-title"
            chunks={[{ text: 'Built to' }, { text: 'outlast motivation.', className: 'grad-cyan' }]}
          />
          <p className="section-lead">
            Every piece of SDOES exists for one job: making sure the promise you made to
            yourself is the one that gets kept.
          </p>
        </motion.div>

        <div className="bento">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.article
                key={f.title}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: (i % 3) * 0.06 }}
                className={`feature ${f.size === 'lg' ? 'feature--lg' : ''}`}
                style={{ ['--accent' as string]: f.color }}
              >
                <div className="feature__top">
                  <span className="feature__icon">
                    <Icon size={22} strokeWidth={1.9} />
                  </span>
                  <span className="feature__tag">{f.tag}</span>
                </div>
                <h3 className="feature__title">{f.title}</h3>
                <p className="feature__text">{f.text}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
