import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowDown, Download } from 'lucide-react';
import { BrandImg, WindowsLogo } from '../components/BrandIcon';
import { requestGatedDownload } from '../components/DownloadGateModal';
import EgoArena from '../components/EgoArena';

const PLATFORMS = [
  { name: 'Windows', href: '/#download', icon: <WindowsLogo size={14} /> },
  { name: 'macOS', href: '/#download', icon: <BrandImg name="apple" size={14} /> },
  { name: 'Linux', href: '/#download', icon: <BrandImg name="linux" size={14} /> },
  { name: 'Android', href: '/#download', icon: <BrandImg name="android" size={14} /> },
  { name: 'Browser extension', href: '/#download', icon: <BrandImg name="googlechrome" size={14} /> },
];

const STATS = [
  { num: '05', label: 'Platforms covered', sub: 'Windows · macOS · Linux · Web · Android soon' },
  { num: '100%', label: 'Local-first', sub: 'Your schedule stays on your device' },
  { num: '0.2.0', label: 'Desktop release', sub: 'Auto-updating · Windows / Linux / macOS' },
  { num: 'Free', label: 'To download', sub: 'No subscription wall. No forced account.' },
];

const TITLE_WORDS = ['Discipline', 'is', 'not', 'a', 'mood.'];

const titleContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.055, delayChildren: 0.08 } },
};
const titleWord = {
  hidden: { opacity: 0, y: '0.45em', filter: 'blur(8px)' },
  show: { opacity: 1, y: '0em', filter: 'blur(0px)', transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function Hero() {
  const rotateX = useSpring(useMotionValue(0), { stiffness: 110, damping: 18 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 110, damping: 18 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 6);
    rotateX.set(-py * 5);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="hero__grid">
          <div className="hero__copy">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="eyebrow"
            >
              <span className="eyebrow__dot" />
              Strict · Discipline · Obsessed · EGO · System
            </motion.div>

            <motion.h1
              variants={titleContainer}
              initial="hidden"
              animate="show"
              className="hero__title"
            >
              <span className="hero__title-line">
                {TITLE_WORDS.map((word) => (
                  <motion.span key={word} variants={titleWord} className="hero__word">
                    {word}
                  </motion.span>
                ))}
              </span>
              <span className="hero__title-line grad-cyan">It&apos;s a system.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.34 }}
              className="hero__lead"
            >
              SDOES is a local-first enforcement OS that blocks distractions, runs your
              schedules, and makes focus non-negotiable — on Windows, macOS, Linux and the
              browser. Android is on its way to Google Play.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.42 }}
              className="hero__ctas"
            >
              <a
                href="/SDES_V3_Setup.exe"
                download
                onClick={(e) => requestGatedDownload(e, '/SDES_V3_Setup.exe', 'Windows Installer (.exe)')}
                className="btn btn--primary btn--lg"
              >
                <WindowsLogo size={17} /> Download for Windows
              </a>
              <a href="#system" className="btn btn--ghost btn--lg">
                Explore the system <ArrowDown size={16} />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="hero__platforms"
            >
              {PLATFORMS.map((p) => (
                <a key={p.name} href={p.href} className="chip">
                  {p.icon}
                  {p.name}
                </a>
              ))}
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.58 }}
              className="hero__note"
            >
              <Download size={13} /> Version 0.2.0 · Desktop auto-updates · Android coming to Google Play
            </motion.p>
          </div>

          {/* ── EGO Guardian arena — the one big thing ─────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 34, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="hero__stage"
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
          >
            <motion.div
              className="hero__arena"
              style={{ rotateX, rotateY, transformPerspective: 1400 }}
            >
              <EgoArena cycle />
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="hero__stats"
        >
          {STATS.map((s) => (
            <div key={s.label} className="stat">
              <div className="stat__num">{s.num}</div>
              <div className="stat__label">{s.label}</div>
              <div className="stat__sub">{s.sub}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
