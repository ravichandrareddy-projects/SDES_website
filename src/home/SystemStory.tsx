import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  Check,
  CalendarDays,
  Flame,
  ShieldAlert,
  Cpu,
  Swords,
  Slice,
} from 'lucide-react';
import EgoArena, { BLOCKED_APPS } from '../components/EgoArena';
import type { BlockedApp } from '../components/EgoArena';
import ScrollWords from '../components/ScrollWords';

type Chapter = {
  index: string;
  letter: string;
  badge: string;
  title: string;
  tagline: string;
  color: string;
  paragraphs: string[];
  points: string[];
  visual: ReactNode;
};

/* ── Chapter visuals ─────────────────────────────────────────────── */

/** A blocked app tile that splits in two when clicked (or tapped) — the scythe cut. */
function CutTile({ app }: { app: BlockedApp }) {
  const [cut, setCut] = useState(false);
  const [hits, setHits] = useState(0);
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  const slice = () => {
    if (timer.current) window.clearTimeout(timer.current);
    setHits((h) => h + 1);
    setCut(true);
    timer.current = window.setTimeout(() => {
      timer.current = null;
      setCut(false);
    }, 2000);
  };

  const face = (
    <>
      <span className="cut-tile__logo">
        <img src={app.icon} alt="" width={40} height={40} draggable={false} />
      </span>
      <span className="cut-tile__name">{app.name}</span>
      <span className="cut-tile__url">{app.url}</span>
      <span className="cut-tile__cta">
        <Slice size={11} /> Tap to cut
      </span>
    </>
  );

  return (
    <button
      type="button"
      className={`cut-tile cut-tile--${app.name.toLowerCase()} ${cut ? 'is-cut' : ''}`}
      onClick={slice}
      aria-label={`${cut ? 'Sliced' : 'Cut'} ${app.name} with the EGO scythe`}
    >
      <span className="cut-tile__halves" key={hits} aria-hidden="true">
        <span className="cut-tile__half cut-tile__half--top">{face}</span>
        <span className="cut-tile__half cut-tile__half--bottom">{face}</span>
        <span className="cut-tile__slash" />
      </span>
      <span className="cut-tile__after" aria-hidden="true">
        <span className="cut-tile__after-tag">
          <Check size={12} /> EGO Locked
        </span>
        <span className="cut-tile__after-sub">Paused {app.name} until session completes.</span>
      </span>
    </button>
  );
}

function StrictVisual() {
  return (
    <div className="visual-card visual-card--strict">
      <div className="visual-card__head">
        <span className="visual-card__title">
          <ShieldAlert size={15} /> Site &amp; App Shield
        </span>
        <span className="live-pill">
          <span className="live-pill__dot" /> LIVE
        </span>
      </div>
      <div className="cut-grid">
        {BLOCKED_APPS.map((app) => (
          <CutTile key={app.name} app={app} />
        ))}
      </div>
      <div className="shield-caption">
        <span className="shield-caption__dot" />
        Click a blocked app — the scythe does the rest.
      </div>
      <div className="visual-card__foot">
        <span className="visual-card__stat">
          <strong>14</strong> apps paused
        </span>
        <span className="visual-card__stat">
          <strong>38</strong> sites paused
        </span>
        <span className="visual-card__stat visual-card__stat--good">0 loopholes</span>
      </div>
    </div>
  );
}

function DisciplineVisual() {
  const sessions = [
    { time: '05:30', title: 'Morning Protocol', state: 'done' },
    { time: '06:00', title: 'Deep Work — Physics', state: 'active' },
    { time: '09:00', title: 'Problem Sets', state: 'queued' },
    { time: '14:00', title: 'Revision Sprint', state: 'queued' },
    { time: '20:00', title: 'Reading Block', state: 'queued' },
  ];
  return (
    <div className="visual-card">
      <div className="visual-card__head">
        <span className="visual-card__title">
          <CalendarDays size={15} /> Today&apos;s Enforcement Plan
        </span>
        <span className="date-pill">MON · 30 DEC</span>
      </div>
      <div className="schedule">
        {sessions.map((s, i) => (
          <motion.div
            key={s.time}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45, delay: 0.07 * i }}
            className={`schedule-row ${s.state === 'active' ? 'schedule-row--active' : ''}`}
          >
            <span className="schedule-row__time">{s.time}</span>
            <span className="schedule-row__bar" />
            <span className="schedule-row__title">{s.title}</span>
            <span className={`schedule-row__state schedule-row__state--${s.state}`}>
              {s.state === 'done' ? 'DONE' : s.state === 'active' ? 'ACTIVE' : 'QUEUED'}
            </span>
          </motion.div>
        ))}
      </div>
      <div className="visual-card__progress">
        <div className="visual-card__progress-track">
          <span style={{ width: '64%' }} />
        </div>
        <span className="visual-card__progress-label">4h 20m focused today</span>
      </div>
    </div>
  );
}

function ObsessedVisual() {
  const cells = [
    4, 3, 4, 2, 4, 4, 3, 4, 4, 3, 4, 2, 4, 4, 3, 4, 4, 4, 2, 4, 4, 3, 4, 4, 4, 4, 3, 4, 4, 3, 2, 4, 4, 4, 3,
  ];
  return (
    <div className="visual-card">
      <div className="visual-card__head">
        <span className="visual-card__title">
          <Flame size={15} /> Consistency Ledger
        </span>
        <span className="date-pill">LAST 35 DAYS</span>
      </div>
      <div className="streak-hero">
        <div className="streak-hero__num">21</div>
        <div>
          <div className="streak-hero__label">day streak</div>
          <div className="streak-hero__sub">Skipped days without a plan don&apos;t break it.</div>
        </div>
      </div>
      <div className="streak-grid" aria-hidden="true">
        {cells.map((v, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: i * 0.012 }}
            className={`streak-cell streak-cell--${v}`}
          />
        ))}
      </div>
      <div className="visual-card__foot">
        <span className="visual-card__stat">
          <strong>94%</strong> average score
        </span>
        <span className="visual-card__stat">
          <strong>30</strong> reports kept locally
        </span>
      </div>
    </div>
  );
}

function EgoVisual() {
  return (
    <div className="visual-card visual-card--ego">
      <div className="visual-card__head">
        <span className="visual-card__title">
          <Swords size={15} /> EGO Guardian — Reaper
        </span>
        <span className="threat-pill">THREAT TERMINATED</span>
      </div>
      <EgoArena head={false} className="ego-arena--embedded" />
      <div className="visual-card__foot">
        <span className="visual-card__stat">
          <strong>3D</strong> Reaper · strikes left &amp; right
        </span>
        <span className="visual-card__stat visual-card__stat--good">Runs locally · WebGL</span>
      </div>
    </div>
  );
}

function SystemVisual() {
  const rows = [
    { label: 'EGO Shield', value: 'ONLINE', tone: 'good' },
    { label: 'Schedule Engine', value: 'SYNCED', tone: 'good' },
    { label: 'Browser Enforcer', value: 'ATTACHED', tone: 'good' },
    { label: 'Android Link', value: 'PAIRED · LAN', tone: 'info' },
    { label: 'Cloud dependency', value: 'NONE', tone: 'muted' },
  ];
  return (
    <div className="visual-card">
      <div className="visual-card__head">
        <span className="visual-card__title">
          <Cpu size={15} /> System Status
        </span>
        <span className="live-pill">
          <span className="live-pill__dot" /> ALL SYSTEMS
        </span>
      </div>
      <div className="status-list">
        {rows.map((r, i) => (
          <motion.div
            key={r.label}
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4, delay: 0.07 * i }}
            className="status-row"
          >
            <span className={`status-row__dot status-row__dot--${r.tone}`} />
            <span className="status-row__label">{r.label}</span>
            <span className={`status-row__value status-row__value--${r.tone}`}>{r.value}</span>
          </motion.div>
        ))}
      </div>
      <div className="system-flow" aria-hidden="true">
        <span>DESKTOP</span>
        <i />
        <span>BROWSER</span>
        <i />
        <span>ANDROID</span>
        <i />
        <span>ONE SYSTEM</span>
      </div>
    </div>
  );
}

/* ── Chapters data ───────────────────────────────────────────────── */

const CHAPTERS: Chapter[] = [
  {
    index: '01',
    letter: 'S',
    badge: 'Enforcement Layer 01',
    title: 'STRICT.',
    tagline: 'The environment decides.',
    color: '#00e5ff',
    paragraphs: [
      'You are now in a restricted environment — a locked room built for one purpose: your work. No social media. No entertainment. No tabs that don’t serve the mission.',
      'SDOES enforces that boundary automatically. You sit, you focus, you finish what you started — not because you feel motivated, but because the system leaves you no other option.',
    ],
    points: ['Site & app shield', 'Strict mode lock', 'Zero loopholes'],
    visual: <StrictVisual />,
  },
  {
    index: '02',
    letter: 'D',
    badge: 'Consistency Protocol',
    title: 'DISCIPLINE.',
    tagline: 'Motivation is a feeling. Systems are not.',
    color: '#a78bfa',
    paragraphs: [
      'SDOES does not ask how you feel today. It asks what is scheduled — then makes sure you do it. Every day you open the app, your sessions and tasks are already waiting.',
      'One session builds a habit. One habit builds an identity. One identity changes everything. You will not miss a day.',
    ],
    points: ['Smart schedule builder', 'Start & end reminders', 'Daily score out of 100'],
    visual: <DisciplineVisual />,
  },
  {
    index: '03',
    letter: 'O',
    badge: 'Obsession Loop',
    title: 'OBSESSED.',
    tagline: 'One mission. Total focus.',
    color: '#ffb020',
    paragraphs: [
      'Greatness is not occasional. It is repeated — until the work stops feeling like effort and starts feeling like who you are.',
      'SDOES keeps score of every focused minute, protects your streak and turns consistency into something you can see. Obsession stops being a word and becomes a record.',
    ],
    points: ['Streak protection', 'Progress reports', 'Ego Coins & unlocks'],
    visual: <ObsessedVisual />,
  },
  {
    index: '04',
    letter: 'E',
    badge: 'Threat Termination',
    title: 'EGO.',
    tagline: 'Your ambition, enforced by code.',
    color: '#ff2d55',
    paragraphs: [
      'Your schedule is protected by EGO. EGO does not negotiate. EGO does not warn twice. Every distraction is treated as a threat — and every threat is eliminated without mercy.',
      'When a blocked app tries to open, the Reaper appears — a full-body 3D guardian who swings from the left or the right and slices the distraction away. No negotiation. No second warning.',
      'Point your ego and your obsession at one dream — and let them drag you to it. That is the whole point of SDOES.',
    ],
    points: ['3D Reaper guardian', 'Animated block shield', 'Runs fully offline'],
    visual: <EgoVisual />,
  },
  {
    index: '05',
    letter: 'S',
    badge: 'Core System Status',
    title: 'SYSTEM.',
    tagline: 'Not features. One organism.',
    color: '#2bff88',
    paragraphs: [
      'Strict, Discipline, Obsessed, Ego — all running as one. You open your laptop and SDOES is already waiting. You open your browser and SDOES is already watching. You pick up your phone and the plan follows you.',
      'There is no gap between sessions and no gap between your goals and your execution. SDOES is not something you use. SDOES is something you live inside.',
    ],
    points: ['Desktop + browser + Android', 'Local-first by architecture', 'Private LAN sync via QR'],
    visual: <SystemVisual />,
  },
];

/* ── Chapter card ────────────────────────────────────────────────── */

function ChapterBlock({ chapter, active }: { chapter: Chapter; active: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  const letterY = useTransform(scrollYProgress, [0, 1], ['14%', '-14%']);
  const letterOpacity = useTransform(scrollYProgress, [0.05, 0.32, 0.62, 0.92], [0.22, 1, 1, 0.25]);
  const letterScale = useTransform(scrollYProgress, [0.05, 0.32, 0.62, 0.92], [0.84, 1, 1, 0.92]);
  const visualY = useTransform(scrollYProgress, [0, 1], [26, -26]);

  return (
    <div
      className={`chapter ${active ? 'is-active' : ''}`}
      id={`chapter-${chapter.index}`}
      ref={ref}
      style={{ '--accent': chapter.color } as CSSProperties}
    >
      <div className="wrap">
        <div className="chapter__card">
          <div className="chapter__glow" aria-hidden="true" />
          <div className="chapter__copy">
            <div className="chapter__meta">
              <span className="chapter__index">{chapter.index} / 05</span>
              <span className="chapter__badge">{chapter.badge}</span>
            </div>

            <motion.div
              className="chapter__letter"
              style={reduce ? undefined : { y: letterY, opacity: letterOpacity, scale: letterScale }}
              aria-hidden="true"
            >
              {chapter.letter}
            </motion.div>

            <motion.h3
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6 }}
              className="chapter__title"
            >
              {chapter.title}
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="chapter__tagline"
            >
              {chapter.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="chapter__text"
            >
              {chapter.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.22 }}
              className="chapter__points"
            >
              {chapter.points.map((pt) => (
                <span key={pt} className="chapter__point">
                  <Check size={13} /> {pt}
                </span>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="chapter__visual"
          >
            <motion.div style={reduce ? undefined : { y: visualY }}>{chapter.visual}</motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* ── Section ─────────────────────────────────────────────────────── */

export default function SystemStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const chaptersRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [railVisible, setRailVisible] = useState(false);

  useEffect(() => {
    let raf = 0;

    const measure = () => {
      raf = 0;
      const nodes = chaptersRef.current
        ? Array.from(chaptersRef.current.querySelectorAll<HTMLElement>('.chapter'))
        : [];
      const line = window.innerHeight * 0.5;
      let next = -1;

      if (nodes.length) {
        const first = nodes[0].getBoundingClientRect();
        const last = nodes[nodes.length - 1].getBoundingClientRect();
        if (line >= first.top && line <= last.bottom) {
          let bestDist = Number.POSITIVE_INFINITY;
          nodes.forEach((node, i) => {
            const r = node.getBoundingClientRect();
            if (r.top <= line && r.bottom >= line) {
              next = i;
              bestDist = 0;
            } else if (bestDist > 0) {
              const dist = Math.min(Math.abs(r.top - line), Math.abs(r.bottom - line));
              if (dist < bestDist) {
                bestDist = dist;
                next = i;
              }
            }
          });
        }
      }
      setActiveIndex(next);

      const sr = sectionRef.current?.getBoundingClientRect();
      setRailVisible(Boolean(sr && sr.top < window.innerHeight * 0.55 && sr.bottom > window.innerHeight * 0.45));
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  const goToChapter = useCallback((i: number) => {
    const chapter = CHAPTERS[i];
    if (!chapter) return;
    document.getElementById(`chapter-${chapter.index}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <section className="story" id="system" ref={sectionRef}>
      <div className="wrap">
        <div className="story__head">
          <div className="eyebrow">
            <span className="eyebrow__dot" /> The SDOES System
          </div>
          <ScrollWords
            as="h2"
            className="section-title"
            chunks={[
              { text: 'Five letters.' },
              { text: 'One relentless engine.', className: 'grad-cyan' },
            ]}
          />
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="section-lead"
          >
            SDOES is not a productivity app. It is a personal enforcement operating system for
            people who are done managing themselves manually. Scroll through the system — or
            jump straight to the download.
          </motion.p>
        </div>
      </div>

      <div className="story__chapters" ref={chaptersRef}>
        {CHAPTERS.map((c, i) => (
          <ChapterBlock key={c.index} chapter={c} active={activeIndex === i} />
        ))}
      </div>

      <aside
        className={`letter-rail ${railVisible ? 'is-visible' : ''}`}
        aria-label="SDOES chapter progress"
        aria-hidden={!railVisible}
      >
        {CHAPTERS.map((c, i) => (
          <button
            key={c.index}
            type="button"
            tabIndex={railVisible ? 0 : -1}
            className={`letter-rail__item ${activeIndex === i ? 'is-active' : ''} ${
              activeIndex > i ? 'is-past' : ''
            }`}
            style={{ '--lc': c.color } as CSSProperties}
            onClick={() => goToChapter(i)}
            aria-label={`Chapter ${c.index}: ${c.title} ${c.tagline}`}
            aria-current={activeIndex === i ? 'true' : undefined}
          >
            <span className="letter-rail__letter">{c.letter}</span>
            <span className="letter-rail__label">{c.badge}</span>
          </button>
        ))}
      </aside>
    </section>
  );
}
