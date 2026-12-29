import { lazy, Suspense, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Apple, ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, CalendarDays, ChartNoAxesColumnIncreasing,
  Check, Code2, Download, FileText, Globe, Laptop, LockKeyhole, Pause, Play, RotateCcw, Smartphone, Terminal,
} from 'lucide-react';
import DownloadModal, { type DownloadPlatform } from '../components/DownloadModal';
import EgoDemo from '../components/EgoDemo';
import ScytheArea from '../components/ScytheArea';

const EgoStage = lazy(() => import('../components/EgoStage'));

const chapters = [
  { letter: 'S', name: 'Strict', id: 'strict' },
  { letter: 'D', name: 'Discipline', id: 'discipline' },
  { letter: 'E', name: 'Enforcement', id: 'ego' },
  { letter: 'S', name: 'System', id: 'system' },
];

const sampleSchedule = [
  { time: '09:00', title: 'Write a first draft', length: '45 min', note: 'Text editor and research notes stay available.' },
  { time: '09:45', title: 'Take a break', length: '10 min', note: 'This block gives you time away from the desk.' },
  { time: '09:55', title: 'Review and revise', length: '30 min', note: 'Review the draft and mark the changes you need.' },
];

function Wordmark() {
  return <span className="site-wordmark">
    <span aria-hidden="true" className="site-mark"><i /><i /><i /></span>SDES
  </span>;
}

export function SiteHeader() {
  return <header className="site-header">
    <div className="site-frame site-nav">
      <Link to="/" aria-label="SDES home"><Wordmark /></Link>
      <nav aria-label="Primary navigation">
        <Link to="/#sdes-main">How it works</Link>
        <Link to="/#ego">EGO demo</Link>
        <Link to="/setup">Setup guide</Link>
      </nav>
      <Link to="/#download-section" className="site-button site-button-outline">Download <ArrowDown size={15} aria-hidden="true" /></Link>
    </div>
  </header>;
}

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="site-frame site-footer-inner">
      <div><Link to="/" aria-label="SDES home"><Wordmark /></Link><p>Strict · Discipline · Enforcement · System</p></div>
      <nav aria-label="Footer navigation">
        <Link to="/setup">Setup guide</Link>
        <Link to="/possibilities">Possibilities</Link>
        <Link to="/#download-section">Downloads</Link>
      </nav>
    </div>
  </footer>;
}

function SiteIntro({ motionOn, toggleMotion }: { motionOn: boolean; toggleMotion: () => void }) {
  const [intro, setIntro] = useState(true);
  useEffect(() => {
    if (!intro || !motionOn) return;
    const done = window.setTimeout(() => setIntro(false), 2700);
    return () => window.clearTimeout(done);
  }, [intro, motionOn]);

  const cinematic = intro && motionOn;
  return <section id="hero" className="site-hero" aria-labelledby="intro-title" data-intro={cinematic}>
    <div className="site-frame site-hero-inner">
      <div className="site-hero-copy">
        <div className="site-cinematic-title">
          <h1 id="intro-title">SD<span className="site-intro-e">E<i aria-hidden="true" /></span>S<span className="site-title-period">.</span></h1>
          <div className="site-hero-divider" aria-hidden="true" />
          <p className="site-expansion">Strict Discipline Enforcement System</p>
        </div>
        <div className="site-hero-detail">
          <p>Plan your work. Set the rules for each focus block. Let EGO handle interruptions.</p>
          <div className="site-hero-actions">
            <a className="site-button site-button-primary" href="#sdes-main">Explore SDES <ArrowDownRight size={18} aria-hidden="true" /></a>
            <a className="site-text-link" href="#ego">See EGO in action <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
      <ScytheArea className="site-hero-stage" motion={motionOn}>
        <div className="site-orbit" aria-hidden="true"><i /><i /><i /></div>
        <Suspense fallback={null}><EgoStage variant="hero" motion={motionOn} /></Suspense>
        <span className="site-hero-ego"><span className="site-diamond" /> EGO Enforcer</span>
      </ScytheArea>
    </div>
    <div className="site-frame site-hero-controls">
      <a href="#sdes-main" className="site-scroll-link"><ArrowDown size={15} aria-hidden="true" /> The system</a>
      <div className="site-motion-buttons">
        {motionOn && <button type="button" className="site-quiet-button" onClick={() => setIntro(!intro)}>
          {cinematic ? <><ArrowRight size={14} aria-hidden="true" /> Skip intro</>
            : <><RotateCcw size={14} aria-hidden="true" /> Replay intro</>}
        </button>}
        <button type="button" className="site-quiet-button" onClick={() => {
          setIntro(false);
          toggleMotion();
        }}>
          {motionOn ? <><Pause size={14} aria-hidden="true" /> Pause motion</>
            : <><Play size={14} aria-hidden="true" /> Enable motion</>}
        </button>
      </div>
    </div>
  </section>;
}

function ChapterTitle({ letter, name, id, title, description }: {
  letter: string; name: string; id: string; title: string; description: string;
}) {
  return <div className="chapter-copy">
    <p className="chapter-label"><span aria-hidden="true">{letter}</span>{name}</p>
    <h2 id={id}>{title}</h2>
    <p className="chapter-description">{description}</p>
  </div>;
}

function SiteShowcase({ motionOn }: { motionOn: boolean }) {
  const [strict, setStrict] = useState(true);
  const [scheduleBlock, setScheduleBlock] = useState(0);
  const reveal = motionOn ? {
    initial: { opacity: 0, y: 22 }, whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-42px' }, transition: { duration: 0.52 },
  } : {};
  return (
    <div className="site-frame site-showcase" id="sdes-main">
      <section className="site-system-intro" aria-labelledby="system-intro-title">
        <h2 id="system-intro-title">The four parts of SDES.</h2>
        <nav aria-label="SDES components" className="chapter-index">
          {chapters.map(({ letter, name, id }) => <a href={`#${id}`} key={id}>
            <span aria-hidden="true">{letter}</span><strong>{name}</strong><ArrowDownRight size={18} aria-hidden="true" />
          </a>)}
        </nav>
      </section>

      <motion.section {...reveal} id="strict" className="site-chapter" aria-labelledby="strict-title">
        <ChapterTitle id="strict-title" letter="S" name="Strict" title="Decide what gets through."
          description="Give each focus block an allowlist. Keep your editor, notes, and research available while distracting apps and sites stay out of the way." />
        <div className="site-product-card">
          <div className="product-card-heading">
            <h3><LockKeyhole size={17} aria-hidden="true" /> Focus rules</h3>
            <button className="site-switch" type="button" role="switch" aria-checked={strict} aria-label="Strict mode preview" onClick={() => setStrict(value => !value)}>
              <span>{strict ? 'On' : 'Off'}</span><i />
            </button>
          </div>
          {[
            { name: 'Code editor', Icon: Code2, allowed: true },
            { name: 'Research notes', Icon: FileText, allowed: true },
            { name: 'Social feed', Icon: Globe, allowed: false },
          ].map(({ name, Icon, allowed }) => <div key={name} className="site-rule">
            <span><Icon size={18} aria-hidden="true" />{name}</span>
            <span className={allowed || !strict ? 'rule-allowed' : 'rule-blocked'}>
              {allowed || !strict ? <Check size={14} aria-hidden="true" /> : <LockKeyhole size={14} aria-hidden="true" />}
              {allowed || !strict ? 'Allowed' : 'Restricted'}
            </span>
          </div>)}
        </div>
      </motion.section>

      <motion.section {...reveal} id="discipline" className="site-chapter" aria-labelledby="discipline-title">
        <ChapterTitle id="discipline-title" letter="D" name="Discipline" title="Put the work on your calendar."
          description="Create work blocks and breaks. Give each block a task and the resources you’ll need when it starts." />
        <div className="site-product-card">
          <div className="product-card-heading"><h3><CalendarDays size={17} aria-hidden="true" /> Morning plan</h3></div>
          <div role="group" aria-label="Sample schedule">
            {sampleSchedule.map((block, index) => <button type="button" key={block.time} className="site-schedule-row" aria-pressed={scheduleBlock === index}
              onClick={() => setScheduleBlock(index)}>
              <span className="site-diamond" /><time>{block.time}</time><strong>{block.title}</strong><small>{block.length}</small>
            </button>)}
          </div>
          <p className="site-schedule-note" aria-live="polite">{sampleSchedule[scheduleBlock].note}</p>
        </div>
      </motion.section>

      <motion.section {...reveal} id="ego" className="site-chapter site-chapter-ego" aria-labelledby="ego-title">
        <ChapterTitle id="ego-title" letter="E" name="Enforcement" title="EGO steps in when a distraction opens."
          description="Try opening a restricted app or tab during a focus block. EGO intercepts it and makes the block visible, so you can get back to your task." />
        <EgoDemo motion={motionOn} />
      </motion.section>

      <motion.section {...reveal} id="system" className="site-chapter" aria-labelledby="system-title">
        <ChapterTitle id="system-title" letter="S" name="System" title="See where your focus time went."
          description="Review your schedule, completed sessions, and interruptions together. Use your history to adjust the next day’s plan." />
        <div className="site-product-card site-report-card">
          <div className="product-card-heading">
            <h3><ChartNoAxesColumnIncreasing size={17} aria-hidden="true" /> Focus time</h3><small>Example week</small>
          </div>
          <figure aria-label="Example focus time for five days, totaling 6 hours and 20 minutes.">
            <figcaption><strong>6h 20m</strong><span>across five days</span></figcaption>
            <div className="site-report-bars" aria-hidden="true">
              {[[45, 'Mon'], [80, 'Tue'], [55, 'Wed'], [110, 'Thu'], [90, 'Fri']].map(([minutes, day]) => <div key={day}>
                <div><i style={{ height: `${Number(minutes) / 120 * 100}%` }} /></div><span>{day}</span>
              </div>)}
            </div>
          </figure>
        </div>
      </motion.section>
    </div>
  );
}

const downloads = [
  { name: 'Windows', detail: 'Desktop installer', Icon: Laptop, platform: 'windows' },
  { name: 'macOS', detail: 'Installation script', Icon: Apple, platform: 'macos' },
  { name: 'Linux', detail: 'DEB and RPM packages', Icon: Terminal, platform: 'linux' },
  { name: 'Browser extension', detail: 'Extension ZIP', Icon: Globe, href: '/sdes-browser-extension.zip' },
  { name: 'Android', detail: 'Companion test build · v1.1.0', Icon: Smartphone, href: '/sdes-mobile-companion.apk?v=1.1.0' },
] as const;

function Downloads() {
  const [platform, setPlatform] = useState<DownloadPlatform | null>(null);
  return <section id="download-section" className="site-download" aria-labelledby="download-title">
    <div className="site-frame">
      <div className="site-download-heading">
        <h2 id="download-title">Get SDES.</h2>
        <Link to="/setup" className="site-text-link">Read the setup guide <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
      <div className="site-download-list">
        {downloads.map(entry => {
          const { name, detail, Icon } = entry;
          const content = <><Icon size={22} aria-hidden="true" /><span><strong>{name}</strong><small>{detail}</small></span><Download size={17} aria-hidden="true" /></>;
          return 'platform' in entry
            ? <button type="button" key={name} onClick={() => setPlatform(entry.platform)}>{content}</button>
            : <a key={name} href={entry.href} download>{content}</a>;
        })}
      </div>
      <DownloadModal platform={platform} onClose={() => setPlatform(null)} />
    </div>
  </section>;
}

export default function LandingPage() {
  const prefersReduced = useReducedMotion();
  const [motionPreference, setMotionPreference] = useState<boolean | null>(null);
  const motionOn = motionPreference ?? !prefersReduced;
  return <main id="site-content" className="sdes-landing" data-motion={motionOn}>
    <SiteIntro motionOn={motionOn} toggleMotion={() => setMotionPreference(!motionOn)} />
    <SiteShowcase motionOn={motionOn} />
    <Downloads />
  </main>;
}
