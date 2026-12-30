import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Eye,
  GraduationCap,
  Laptop,
  Lock,
  MonitorX,
  Radar,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Users,
  Wifi,
  XCircle,
} from 'lucide-react';
import { useEffect } from 'react';

interface BranchInfo {
  code: string;
  name: string;
  prefix: string;
  sections: {
    label: string;
    mentor: string;
    students: number;
    online: number;
    warnings: number;
  }[];
}

const KHIT_BRANCHES: BranchInfo[] = [
  {
    code: 'CSE',
    name: 'Computer Science & Engineering',
    prefix: '05',
    sections: [
      { label: 'Section A', mentor: 'Dr. Ramesh K.', students: 64, online: 62, warnings: 1 },
      { label: 'Section B', mentor: 'Prof. Lakshmi N.', students: 62, online: 59, warnings: 2 },
      { label: 'Section C', mentor: 'Prof. Suresh V.', students: 60, online: 58, warnings: 0 },
    ],
  },
  {
    code: 'ECE',
    name: 'Electronics & Communication',
    prefix: '04',
    sections: [
      { label: 'Section A', mentor: 'Dr. Kavitha R.', students: 60, online: 57, warnings: 1 },
      { label: 'Section B', mentor: 'Prof. Srinivas M.', students: 58, online: 56, warnings: 0 },
    ],
  },
  {
    code: 'EEE',
    name: 'Electrical & Electronics',
    prefix: '02',
    sections: [
      { label: 'Section A', mentor: 'Prof. Prasad B.', students: 54, online: 52, warnings: 0 },
    ],
  },
  {
    code: 'MECH',
    name: 'Mechanical Engineering',
    prefix: '03',
    sections: [
      { label: 'Section A', mentor: 'Dr. Venkatesh T.', students: 52, online: 49, warnings: 1 },
    ],
  },
  {
    code: 'AI&DS',
    name: 'AI & Data Science',
    prefix: '54',
    sections: [
      { label: 'Section A', mentor: 'Prof. Anitha S.', students: 60, online: 59, warnings: 0 },
      { label: 'Section B', mentor: 'Prof. Kiran P.', students: 58, online: 55, warnings: 1 },
    ],
  },
  {
    code: 'DS',
    name: 'Data Science',
    prefix: '44',
    sections: [
      { label: 'Section A', mentor: 'Prof. Deepika G.', students: 56, online: 54, warnings: 0 },
    ],
  },
  {
    code: 'CIVIL',
    name: 'Civil Engineering',
    prefix: '01',
    sections: [
      { label: 'Section A', mentor: 'Dr. Mohan R.', students: 48, online: 45, warnings: 0 },
    ],
  },
  {
    code: 'AI&ML',
    name: 'AI & Machine Learning',
    prefix: '42',
    sections: [
      { label: 'Section A', mentor: 'Prof. Harish C.', students: 60, online: 58, warnings: 1 },
    ],
  },
  {
    code: 'IT',
    name: 'Information Technology',
    prefix: '12',
    sections: [
      { label: 'Section A', mentor: 'Prof. Swathi D.', students: 60, online: 57, warnings: 0 },
      { label: 'Section B', mentor: 'Prof. Naveen J.', students: 58, online: 55, warnings: 2 },
    ],
  },
];

type FeasibilityFilter = 'all' | 'buildable' | 'partial' | 'limit' | 'blocked';

interface PiFeature {
  id: string;
  title: string;
  category: Exclude<FeasibilityFilter, 'all'>;
  statusLabel: string;
  detail: string;
  note: string;
  icon: typeof ShieldCheck;
  color: string;
}

const PI2_MATRIX: PiFeature[] = [
  {
    id: 'stealth-overlay',
    title: 'Screen-Share-Hidden Overlay Detection',
    category: 'buildable',
    statusLabel: 'Buildable Today',
    detail:
      'Windows API (GetWindowDisplayAffinity) can detect third-party windows marked WDA_EXCLUDEFROMCAPTURE — the exact trick used by invisible AI interview-helper overlays.',
    note: 'Works cleanly with explicit candidate consent during the interview window.',
    icon: Eye,
    color: '#2bff88',
  },
  {
    id: 'displays',
    title: 'Multi-Monitor & Virtual Camera Scan',
    category: 'buildable',
    statusLabel: 'Buildable Today',
    detail:
      'Detects secondary displays, mirrored HDMI capture cards, and virtual camera drivers (e.g. OBS Virtual Cam) before an assessment begins.',
    note: 'Standard OS display and device enumeration APIs.',
    icon: MonitorX,
    color: '#00e5ff',
  },
  {
    id: 'remote-tools',
    title: 'Remote Desktop & Unauthorized App Check',
    category: 'buildable',
    statusLabel: 'Buildable Today',
    detail:
      'Flags active remote-control tools (AnyDesk, TeamViewer, RustDesk) and pauses distracting or unauthorized background apps during the consented session.',
    note: 'Direct extension of SDOES desktop process rules.',
    icon: ShieldCheck,
    color: '#00e5ff',
  },
  {
    id: 'focus-telemetry',
    title: 'Tab-Switch & Paste-Burst Alerts',
    category: 'buildable',
    statusLabel: 'Buildable Today',
    detail:
      'Logs window focus loss and sudden large clipboard pastes to the interviewer timeline so reviewers see clear context without invading personal files.',
    note: 'Zero screenshots or keylogging required.',
    icon: ShieldAlert,
    color: '#2bff88',
  },
  {
    id: 'lan-scan',
    title: 'Same-Wi-Fi Device Count (Pre-Check)',
    category: 'partial',
    statusLabel: 'Partial / Context Only',
    detail:
      'A local ARP/mDNS scan can count devices on the same router subnet — useful only as rough context, never as proof of cheating.',
    note: 'Hostel, apartment, and family Wi-Fi normally have 10–30+ active devices.',
    icon: Wifi,
    color: '#ffb020',
  },
  {
    id: 'room-distance',
    title: 'Exact Room Distance & People Off-Camera',
    category: 'limit',
    statusLabel: 'Hardware Limit',
    detail:
      'Standard laptop Wi-Fi cannot measure meter-level distance to nearby phones or detect silent people standing behind the screen. Modern phones also randomize Bluetooth MACs.',
    note: 'Requires dedicated UWB / external room-camera hardware — not feasible from software alone.',
    icon: Radar,
    color: '#a78bfa',
  },
  {
    id: 'silent-stealth',
    title: 'Hidden / Silent Install Without User Knowing',
    category: 'blocked',
    statusLabel: 'Must NOT Build',
    detail:
      'Running silently without informing the candidate crosses into spyware, gets blocked immediately by Windows Defender/AV, and violates privacy laws (India DPDP Act, GDPR, CCPA).',
    note: 'SDOES PI 2 is strictly transparent and consent-first.',
    icon: XCircle,
    color: '#ff2d55',
  },
];

export default function PossibilitiesPage() {
  const [branchIdx, setBranchIdx] = useState(0);
  const [sectionIdx, setSectionIdx] = useState(0);
  const [simWarnings, setSimWarnings] = useState(0);
  const [piFilter, setPiFilter] = useState<FeasibilityFilter>('all');
  const [scanState, setScanState] = useState<'idle' | 'scanning' | 'done'>('idle');

  useEffect(() => {
    document.title = 'Endless Possibilities (P1 & PI 2) — SDOES';
  }, []);

  const branch = KHIT_BRANCHES[branchIdx];
  const section = branch.sections[sectionIdx] ?? branch.sections[0];
  const sampleRolls = [1, 2, 3].map((n) => `22KH1A${branch.prefix}${String(n).padStart(2, '0')}`);

  const totalStudents = KHIT_BRANCHES.reduce(
    (sum, b) => sum + b.sections.reduce((s, sec) => s + sec.students, 0),
    0,
  );

  const visibleMatrix =
    piFilter === 'all' ? PI2_MATRIX : PI2_MATRIX.filter((m) => m.category === piFilter);

  const handleBranchChange = (idx: number) => {
    setBranchIdx(idx);
    setSectionIdx(0);
  };

  const runDemoScan = () => {
    setScanState('scanning');
    window.setTimeout(() => setScanState('done'), 900);
  };

  return (
    <div className="page">
      <div className="wrap">
        {/* Hero */}
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="page__hero"
        >
          <div className="eyebrow">
            <span className="eyebrow__dot" /> Endless Possibilities · R&amp;D Lab
          </div>
          <h1 className="page__title">
            Beyond personal focus. <span className="grad-cyan">Built to scale.</span>
          </h1>
          <p className="page__lead">
            Two future directions built on top of the SDOES enforcement core: a multi-tier
            University &amp; College exam system (<strong>SDOES P1</strong>) and a transparent,
            consent-first Interview Integrity R&amp;D concept (<strong>SDOES PI 2</strong>).
          </p>
          <div className="page__hero-actions">
            <a href="#p1-university" className="btn btn--primary">
              <GraduationCap size={16} /> Explore SDOES P1
            </a>
            <a href="#pi2-interview" className="btn btn--ghost">
              <ShieldCheck size={16} /> Explore SDOES PI 2
            </a>
          </div>
        </motion.header>

        {/* ══ SDOES P1: University & College System ══ */}
        <section id="p1-university" className="setup-block">
          <div className="setup-block__head" style={{ flexWrap: 'wrap' }}>
            <span className="setup-block__num">P1</span>
            <div style={{ flex: 1, minWidth: '220px' }}>
              <h2>SDOES P1 — University &amp; College Integrity System</h2>
              <p style={{ margin: '4px 0 0', fontSize: '13px', color: 'var(--muted)' }}>
                Structured hierarchy for campus study blocks, online tests, and zero-cheating assessments.
              </p>
            </div>
            <span className="dl-status dl-status--live">Feasible Now · B2B Pilot</span>
          </div>

          {/* 4-tier architecture cards */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))',
              gap: '12px',
              marginBottom: '22px',
            }}
          >
            {[
              { icon: Building2, title: 'College Panel', desc: 'Entire campus overview, exam schedules & policies', color: '#00e5ff' },
              { icon: GraduationCap, title: 'Branch Dashboard', desc: 'HOD view across CSE, ECE, EEE, AI&DS, MECH & more', color: '#a78bfa' },
              { icon: Users, title: 'Section Mentor', desc: 'Live exam status & instant warnings per roll number', color: '#ffb020' },
              { icon: Lock, title: 'Student App', desc: 'Consent-based Laptop + Mobile lock during exams', color: '#2bff88' },
            ].map((t) => {
              const Icon = t.icon;
              return (
                <div
                  key={t.title}
                  className="stat"
                  style={{ textAlign: 'left', padding: '16px', alignItems: 'flex-start' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                    <Icon size={17} color={t.color} />
                    <strong style={{ fontSize: '14px', color: '#fff' }}>{t.title}</strong>
                  </div>
                  <span style={{ fontSize: '12.5px', color: 'var(--muted)', lineHeight: 1.55 }}>
                    {t.desc}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Interactive KHIT Campus Preview */}
          <div
            style={{
              padding: 'clamp(16px, 2.5vw, 24px)',
              borderRadius: '16px',
              border: '1px solid rgba(255,255,255,0.08)',
              background: 'rgba(4, 8, 16, 0.72)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '14px' }}>
              <div>
                <div style={{ fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#00e5ff', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                  Interactive Campus Blueprint · Sample: KHIT
                </div>
                <div style={{ fontSize: '13.5px', color: 'var(--muted)', marginTop: '2px' }}>
                  {KHIT_BRANCHES.length} branches · {totalStudents} sample enrolled students · click any branch &amp; section
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSimWarnings((w) => (w >= 3 ? 0 : w + 1))}
                className="btn btn--ghost btn--sm"
              >
                <AlertTriangle size={14} />
                {simWarnings === 0
                  ? 'Simulate Exam Warning'
                  : simWarnings < 3
                    ? `Warning ${simWarnings}/3 — Simulate Next`
                    : 'Reset Warning Demo'}
              </button>
            </div>

            {/* Branch selector pills */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
              {KHIT_BRANCHES.map((b, i) => (
                <button
                  key={b.code}
                  type="button"
                  onClick={() => handleBranchChange(i)}
                  className="chip"
                  style={{
                    cursor: 'pointer',
                    color: i === branchIdx ? '#00e5ff' : 'var(--muted)',
                    fontWeight: i === branchIdx ? 700 : 500,
                    boxShadow: i === branchIdx ? '0 0 18px rgba(0,229,255,0.28)' : 'none',
                  }}
                >
                  {b.code}
                </button>
              ))}
            </div>

            {/* Section tabs */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
              {branch.sections.map((s, i) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => setSectionIdx(i)}
                  className={`btn btn--sm ${i === sectionIdx ? 'btn--primary' : 'btn--ghost'}`}
                >
                  {branch.code} · {s.label}
                </button>
              ))}
            </div>

            {/* Active section mentor card */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
                gap: '14px',
              }}
            >
              <div style={{ padding: '16px', borderRadius: '14px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ fontSize: '12px', color: 'var(--dim)', textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: 'var(--font-mono)' }}>
                  Mentor Dashboard
                </div>
                <div style={{ fontSize: '18px', fontWeight: 800, color: '#fff', marginTop: '4px' }}>
                  {branch.name}
                </div>
                <div style={{ fontSize: '13px', color: '#00e5ff', marginTop: '2px' }}>
                  {section.label} · Mentor: {section.mentor}
                </div>
                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '14px', fontSize: '13px' }}>
                  <span><strong style={{ color: '#fff' }}>{section.students}</strong> <span style={{ color: 'var(--muted)' }}>enrolled</span></span>
                  <span><strong style={{ color: '#4ade80' }}>{section.online}</strong> <span style={{ color: 'var(--muted)' }}>ready</span></span>
                  <span>
                    <strong style={{ color: section.warnings + simWarnings > 0 ? '#ffb020' : '#4ade80' }}>
                      {section.warnings + simWarnings}
                    </strong>{' '}
                    <span style={{ color: 'var(--muted)' }}>warnings</span>
                  </span>
                </div>
              </div>

              <div style={{ padding: '16px', borderRadius: '14px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ fontSize: '12px', color: 'var(--dim)', textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: 'var(--font-mono)', marginBottom: '10px' }}>
                  Sample Roll-Number Sync
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {sampleRolls.map((roll, idx) => {
                    const flagged = idx === 0 && simWarnings > 0;
                    return (
                      <div
                        key={roll}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '8px',
                          padding: '8px 10px',
                          borderRadius: '10px',
                          background: flagged ? 'rgba(255, 176, 32, 0.12)' : 'rgba(255,255,255,0.025)',
                          border: `1px solid ${flagged ? 'rgba(255,176,32,0.45)' : 'rgba(255,255,255,0.06)'}`,
                          fontSize: '12.5px',
                        }}
                      >
                        <code style={{ color: '#e2e8f0', fontFamily: 'var(--font-mono)' }}>{roll}</code>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: flagged ? '#fbbf24' : '#4ade80' }}>
                          <Laptop size={13} />
                          <Smartphone size={13} />
                          <span style={{ fontWeight: 600 }}>
                            {flagged
                              ? simWarnings >= 3
                                ? 'Paused · Escalated'
                                : `Warn ${simWarnings}/3`
                              : 'Locked In'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══ SDOES PI 2: Interview Integrity Panel ══ */}
        <section id="pi2-interview" className="setup-block">
          <div className="setup-block__head" style={{ flexWrap: 'wrap' }}>
            <span className="setup-block__num">PI 2</span>
            <div style={{ flex: 1, minWidth: '220px' }}>
              <h2>SDOES PI 2 — Interview Integrity Panel (R&amp;D)</h2>
              <p style={{ margin: '4px 0 0', fontSize: '13px', color: 'var(--muted)' }}>
                Honest engineering breakdown of what works today, what hits OS/hardware limits, and why consent is non-negotiable.
              </p>
            </div>
            <span className="dl-status dl-status--manual">R&amp;D · Consent-First</span>
          </div>

          <div className="callout callout--warn" style={{ marginTop: 0, marginBottom: '20px' }}>
            <AlertTriangle size={18} />
            <div>
              <strong>Why we do NOT build hidden / silent spying:</strong> Installing silently without telling a candidate behaves like spyware, fails Windows Defender/antivirus checks, and breaks privacy laws (India&apos;s DPDP Act, GDPR). Every SDOES PI 2 check runs <strong>transparently before the interview with explicit candidate permission</strong>.
            </div>
          </div>

          {/* Filter pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '18px' }}>
            {(
              [
                ['all', 'All Checks'],
                ['buildable', 'Buildable Today'],
                ['partial', 'Partial Context'],
                ['limit', 'Hardware Limits'],
                ['blocked', 'Out of Scope'],
              ] as [FeasibilityFilter, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setPiFilter(key)}
                className={`btn btn--sm ${piFilter === key ? 'btn--primary' : 'btn--ghost'}`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Matrix grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
              gap: '14px',
              marginBottom: '22px',
            }}
          >
            {visibleMatrix.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.id}
                  className="feature"
                  style={{ ['--accent' as string]: item.color, padding: '18px' }}
                >
                  <div className="feature__top">
                    <span className="feature__icon">
                      <Icon size={20} strokeWidth={1.9} />
                    </span>
                    <span
                      className="feature__tag"
                      style={{ color: item.color, borderColor: `${item.color}55` }}
                    >
                      {item.statusLabel}
                    </span>
                  </div>
                  <h3 className="feature__title" style={{ fontSize: '16px' }}>{item.title}</h3>
                  <p className="feature__text" style={{ fontSize: '13px' }}>{item.detail}</p>
                  <p style={{ margin: '10px 0 0', fontSize: '11.5px', color: 'var(--dim)', fontStyle: 'italic' }}>
                    {item.note}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Interactive Pre-Interview Consent Check Mock */}
          <div
            style={{
              padding: 'clamp(16px, 2.5vw, 22px)',
              borderRadius: '16px',
              border: '1px solid rgba(255,255,255,0.08)',
              background: 'rgba(4, 8, 16, 0.72)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '12px' }}>
              <div>
                <div style={{ fontWeight: 700, color: '#fff', fontSize: '15px' }}>
                  Pre-Interview Consent Check (Sample Preview)
                </div>
                <div style={{ fontSize: '12.5px', color: 'var(--muted)' }}>
                  Demo only — runs locally in your browser UI, never scans your real system.
                </div>
              </div>
              <button
                type="button"
                onClick={runDemoScan}
                className="btn btn--primary btn--sm"
                disabled={scanState === 'scanning'}
              >
                <CheckCircle2 size={14} />
                {scanState === 'scanning' ? 'Checking…' : scanState === 'done' ? 'Run Again' : 'Run Sample Pre-Check'}
              </button>
            </div>

            {scanState === 'done' && (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))',
                  gap: '10px',
                  marginTop: '10px',
                  fontSize: '12.5px',
                }}
              >
                {[
                  { label: 'Hidden AI Overlays', val: '0 detected', color: '#4ade80' },
                  { label: 'Extra Displays', val: '1 primary monitor', color: '#4ade80' },
                  { label: 'Remote Desktop Tools', val: 'None running', color: '#4ade80' },
                  { label: 'Wi-Fi Context (info only)', val: '9 devices on subnet*', color: '#fbbf24' },
                ].map((row) => (
                  <div
                    key={row.label}
                    style={{
                      padding: '10px 12px',
                      borderRadius: '10px',
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.07)',
                    }}
                  >
                    <div style={{ color: 'var(--dim)', fontSize: '11px' }}>{row.label}</div>
                    <div style={{ color: row.color, fontWeight: 700, marginTop: '2px' }}>{row.val}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Pilot CTA */}
        <section className="setup-block" style={{ textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.4rem, 2.6vw, 2rem)', margin: '0 0 10px' }}>
            Interested in piloting <span className="grad-cyan">SDOES P1</span> for your campus?
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: '14px', maxWidth: '560px', margin: '0 auto 18px', lineHeight: 1.7 }}>
            We&apos;re exploring early university &amp; college partnerships with custom branch/section dashboards and transparent student exam mode.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <a href="mailto:sdoes141225@gmail.com?subject=SDOES%20P1%20Campus%20Pilot" className="btn btn--primary">
              Contact for Campus Pilot <ArrowRight size={16} />
            </a>
            <Link to="/#download" className="btn btn--ghost">
              Back to Downloads
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
