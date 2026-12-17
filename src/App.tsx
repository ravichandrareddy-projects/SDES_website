import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Monitor, Apple, Terminal, Globe, Smartphone, Copy, Check } from 'lucide-react';
import { Routes, Route } from 'react-router-dom';

import { ThemeProvider, useTheme } from './context/ThemeContext';
import GlobalBackground from './components/GlobalBackground';
import DownloadCard from './components/DownloadCard';
import Hero from './components/Hero';
import WorkflowSection from './components/WorkflowSection';
import CanvasSequence from './components/CanvasSequence';
import Navbar from './components/Navbar';
import SetupGuidePage from './pages/SetupGuidePage';
import PossibilitiesPage from './pages/PossibilitiesPage';


function SectionBadge({ text, color }: { text: string; color: string }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: '8px',
      marginBottom: '20px', padding: '6px 16px', borderRadius: '100px',
      background: `${color}08`, border: `1px solid ${color}30`, color,
      fontFamily: "'JetBrains Mono', monospace", fontSize: '11px',
      fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase' as const,
    }}>
      <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: color, boxShadow: `0 0 8px ${color}`, flexShrink: 0 }} />
      {text}
    </div>
  );
}

function TextSection({ badge, badgeColor, title, accentWord, accentColor, paragraphs, id }: {
  badge: string; badgeColor: string; title: string; accentWord: string; accentColor: string; paragraphs: string[]; id?: string;
}) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section id={id} style={{
      position: 'relative', minHeight: '100svh', width: '100%',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: '120px 6vw', background: 'transparent',
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', maxWidth: '1200px', width: '100%' }}>
        <motion.div
          initial={{ opacity: 0, y: -30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          style={{ textAlign: 'center', marginBottom: '8vh', width: '100%' }}
        >
          <SectionBadge text={badge} color={badgeColor} />
          <h2 style={{
            fontFamily: "'Outfit', sans-serif", fontWeight: 900,
            fontSize: 'clamp(3rem, 6vw, 5rem)', letterSpacing: '-0.03em', lineHeight: 1.05,
            color: isDark ? '#ffffff' : '#0f172a',
            marginTop: '24px'
          }}>
            {title}{' '}
            <span style={{ color: accentColor }}>{accentWord}</span>
          </h2>
        </motion.div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '32px', width: '100%'
        }}>
          {paragraphs.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              style={{
                padding: '40px', borderRadius: '24px',
                background: isDark ? 'rgba(10,10,18,0.4)' : 'rgba(255,255,255,0.85)',
                backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
                border: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(255,255,255,0.6)',
                boxShadow: isDark ? '0 20px 40px rgba(0,0,0,0.4)' : '0 20px 40px rgba(0,0,0,0.05)',
                display: 'flex', alignItems: 'center'
              }}
            >
              <p style={{
                fontFamily: "'Inter', sans-serif",
                color: isDark ? '#94a3b8' : '#334155',
                lineHeight: '1.8', fontSize: 'clamp(1.1rem, 1.5vw, 1.3rem)',
                fontWeight: 400
              }}>{p}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CommandSnippet({
  label,
  cmd,
  extra,
  accent,
  isDark,
}: {
  label: string;
  cmd: string;
  extra: string;
  accent: string;
  isDark: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    void navigator.clipboard?.writeText(cmd).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <div style={{
      padding: '20px', borderRadius: '14px',
      background: isDark ? 'rgba(10,10,18,0.72)' : 'rgba(255,255,255,0.88)',
      border: `1px solid ${isDark ? `${accent}30` : `${accent}45`}`,
      backdropFilter: 'blur(12px)',
      transition: 'all 0.2s ease',
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '10px',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px',
      }}>
        <div style={{
          fontFamily: "'JetBrains Mono', monospace", fontSize: '10px',
          fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase',
          color: accent, display: 'flex', alignItems: 'center', gap: '6px',
        }}>
          <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: accent, boxShadow: `0 0 6px ${accent}` }} />
          {label}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '4px',
            padding: '4px 9px', borderRadius: '6px', cursor: 'pointer',
            fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', fontWeight: 700,
            background: copied ? `${accent}22` : (isDark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.07)'),
            border: `1px solid ${copied ? `${accent}55` : (isDark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.14)')}`,
            color: copied ? accent : (isDark ? '#cbd5e1' : '#334155'),
          }}
        >
          {copied ? <Check size={11} /> : <Copy size={11} />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <code style={{
        display: 'block', padding: '10px 12px', borderRadius: '8px',
        background: isDark ? 'rgba(0,0,0,0.48)' : 'rgba(15,23,42,0.94)',
        color: '#e2e8f0', fontFamily: "'JetBrains Mono', monospace",
        fontSize: '11.5px', lineHeight: 1.5, overflowX: 'auto', whiteSpace: 'nowrap',
      }}>
        $ {cmd}
      </code>
      <p style={{ fontSize: '11px', color: isDark ? '#94a3b8' : '#64748b', fontFamily: "'Inter', sans-serif", margin: 0 }}>
        {extra}
      </p>
    </div>
  );
}

function Home() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const CYAN = '#00f0ff';
  const PINK = '#ff0055';
  const origin = typeof window !== 'undefined' ? window.location.origin : '';

  return (
    <div style={{
      color: isDark ? '#ffffff' : '#1e293b',
      transition: 'color 0.3s ease',
    }}>
      <Hero />
      
      <div id="workflow">
        <WorkflowSection />
      </div>

      <div id="sdes-main" style={{ position: 'relative' }}>
        <CanvasSequence folderPath="/frames/SDES_FRAMES_MAIN" frameCount={150} pinDuration={3000} />
        <TextSection badge="Discipline Enforcement OS" badgeColor={CYAN} title="SDES V3: The Full" accentWord="System" accentColor={CYAN}
          paragraphs={["SDES is not a productivity app. It is a personal enforcement operating system — built for those who are tired of managing themselves manually.", "SDES manages it for you. Automatically, relentlessly, without negotiation. Four systems. One mission. Total focus. Total discipline. Total control.", "Your goals do not wait for motivation. SDES makes sure you never have to wait either."]} />
      </div>

      <CanvasSequence folderPath="/frames/STRICT_FRAMES" frameCount={120} pinDuration={2500} />
      <TextSection badge="Enforcement Layer 01" badgeColor={CYAN} title="S - Strict" accentWord="Mode" accentColor={CYAN}
        paragraphs={["You are now in a restricted environment. Think of it as a locked room built entirely for one purpose — your work.", "No social media. No entertainment. No browser tabs that don't serve your mission. SDES enforces this boundary automatically.", "You will sit. You will focus. You will complete what you started. Not because you feel motivated, but because the system leaves you no other option.", "This is not restriction. This is the architecture of achievement."]} />

      <CanvasSequence folderPath="/frames/DISCIPLINE_FRAMES" frameCount={120} pinDuration={2500} />
      <TextSection badge="Consistency Protocol" badgeColor="#a5b4fc" title="D - Discipline" accentWord="Engine" accentColor={isDark ? '#a5b4fc' : '#6366f1'}
        paragraphs={["Motivation is a feeling. Feelings are unreliable. Systems are not.", "SDES does not ask how you feel today. It asks what is scheduled for today. Then it makes sure you do it.", "Every day you open SDES — your schedule is already waiting. Your tasks are already loaded. Your session has already begun.", "One session builds a habit. One habit builds an identity. One identity changes everything. You will not miss a day."]} />

      <CanvasSequence folderPath="/frames/EGO_FRAMES" frameCount={150} pinDuration={3000} />
      <TextSection badge="Threat Termination" badgeColor={PINK} title="E - EGO" accentWord="Enforcer" accentColor={PINK}
        paragraphs={["Your schedule is protected by EGO. EGO does not negotiate. EGO does not warn twice.", "Your time is not a resource to be wasted. Your mission cannot afford interruption.", "EGO treats every distraction as a threat — and eliminates every threat without mercy.", "This is not parental control. This is your own ambition, enforced by code."]} />

      <CanvasSequence folderPath="/frames/SYSTEM_FRAMES" frameCount={150} pinDuration={3000} />
      <TextSection badge="Core System Status" badgeColor="#00FF41" title="S - The Full" accentWord="System" accentColor="#00FF41"
        paragraphs={["Strict, Discipline, Ego — all running. The system is not four features. It is one organism.", "You open your laptop — SDES is already waiting. You open your browser — SDES is already watching.", "There is no gap between sessions. There is no gap between your goals and your execution.", "SDES is not something you use. SDES is something you live inside."]} />

      {/* ── Download ── */}
      <section id="download-section" style={{
        position: 'relative', width: '100%', display: 'flex',
        flexDirection: 'column', alignItems: 'center',
        padding: '120px 40px', background: 'transparent',
      }}>
        <SectionBadge text="Acquire The System" color={CYAN} />
        <h2 style={{
          fontFamily: "'Outfit', sans-serif", fontWeight: 900,
          textAlign: 'center', marginBottom: '12px',
          fontSize: 'clamp(2rem, 4vw, 3.5rem)', letterSpacing: '-0.02em',
          color: isDark ? '#ffffff' : '#1e293b'
        }}>
          Build The <span style={{ color: CYAN }}>Target.</span>
        </h2>
        <p style={{ color: isDark ? '#64748b' : '#64748b', fontSize: '16px', marginBottom: '64px', textAlign: 'center', fontFamily: "'Inter', sans-serif" }}>
          Let SDES build the discipline.
        </p>

        {/* Primary Desktop Platforms: Windows, Linux, macOS (1-file download each) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '24px', maxWidth: '1280px', width: '100%', marginBottom: '24px',
        }}>
          <DownloadCard
            title="Windows 10 / 11"
            subtitle="Full desktop enforcement agent (.exe) for maximum focus and system-level lockdown."
            status="AVAILABLE"
            icon={Monitor}
            accentColor={CYAN}
            buttonText="Download Windows (.exe)"
            downloadUrl="/SDES_V3_Setup.exe"
          />
          <DownloadCard
            title="Linux (.deb / .rpm)"
            subtitle="Native 1-file Debian/Ubuntu (.deb) installer. RHEL/Fedora (.rpm) & 1-line terminal commands below."
            status="AVAILABLE"
            icon={Terminal}
            accentColor="#22c55e"
            buttonText="Download Linux (.deb)"
            downloadUrl="/SDES_V3_amd64.deb"
          />
          <DownloadCard
            title="macOS (MacBook)"
            subtitle="1-file macOS installer (.command) — builds & installs SDES V3.app into /Applications on Apple Silicon & Intel."
            status="AVAILABLE"
            icon={Apple}
            accentColor="#a78bfa"
            buttonText="Download Mac (.command)"
            downloadUrl="/install-sdes-mac.command"
          />
        </div>

        {/* Companion Downloads */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '24px', maxWidth: '848px', width: '100%', marginBottom: '52px',
        }}>
          <DownloadCard
            title="Browser Extension"
            subtitle="Cross-browser web enforcer (Chrome, Edge, Brave, Firefox). Blocks distracting sites with zero lag."
            status="AVAILABLE"
            icon={Globe}
            accentColor={PINK}
            buttonText="Download Extension (.zip)"
            downloadUrl="/sdes-browser-extension.zip"
          />
          <DownloadCard
            title="Mobile Companion"
            subtitle="Android APK ready for LAN/Cloud focus sync. (iOS mobile build requires Xcode on macOS.)"
            status="AVAILABLE"
            icon={Smartphone}
            accentColor="#38bdf8"
            buttonText="Download Android (.apk)"
            downloadUrl="/sdes-mobile-companion.apk"
          />
        </div>

        {/* Terminal Install Commands (Linux & macOS) */}
        <div style={{
          maxWidth: '1120px', width: '100%', marginBottom: '56px',
        }}>
          <div style={{
            textAlign: 'center', marginBottom: '20px',
            fontFamily: "'JetBrains Mono', monospace", fontSize: '11px',
            fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase',
            color: isDark ? '#94a3b8' : '#475569',
          }}>
            Terminal Quick-Install Commands — Linux &amp; macOS
          </div>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px',
          }}>
            {[
              {
                label: 'Linux — Debian / Ubuntu / Mint (.deb)',
                cmd: `curl -fLO ${origin}/SDES_V3_amd64.deb && sudo apt install -y ./SDES_V3_amd64.deb`,
                extra: 'Or click Download Linux (.deb) above and run: sudo apt install ./SDES_V3_amd64.deb',
                accent: '#22c55e',
              },
              {
                label: 'Linux — RHEL / Fedora / Rocky (.rpm)',
                cmd: `curl -fLO ${origin}/SDES_V3_x86_64.rpm && sudo dnf install -y ./SDES_V3_x86_64.rpm`,
                extra: 'For openSUSE: sudo zypper install ./SDES_V3_x86_64.rpm',
                accent: '#22c55e',
              },
              {
                label: 'Linux — Auto-Detect Distro (1-Line)',
                cmd: `curl -fsSL ${origin}/install-sdes-linux.sh | SDES_SITE_URL="${origin}" bash`,
                extra: 'Automatically detects apt, dnf, or zypper and installs the matching package',
                accent: '#22c55e',
              },
              {
                label: 'macOS — 1-Line Terminal Installer',
                cmd: `curl -fsSL ${origin}/install-sdes-mac.command | bash`,
                extra: 'Or double-click the downloaded install-sdes-mac.command (run chmod +x if prompted)',
                accent: '#a78bfa',
              },
              {
                label: 'macOS — Manual Source Build',
                cmd: 'git clone https://github.com/ravichandrareddy-projects/SDES_desktop.git && cd SDES_desktop && pnpm install && pnpm tauri build',
                extra: 'Requires Xcode Command Line Tools, Node/pnpm, and Rust — outputs SDES V3.app & .dmg',
                accent: '#a78bfa',
              },
            ].map((item) => (
              <CommandSnippet
                key={item.label}
                label={item.label}
                cmd={item.cmd}
                extra={item.extra}
                accent={item.accent}
                isDark={isDark}
              />
            ))}
          </div>
        </div>

        <div style={{ width: '100%', maxWidth: '500px', height: '1px', background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.08)', marginBottom: '40px' }} />
        <div style={{
          marginBottom: '32px', padding: '14px 22px', borderRadius: '12px',
          border: `1px dashed ${isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.15)'}`,
          fontFamily: "'JetBrains Mono', monospace", fontSize: '11.5px',
          color: isDark ? '#94a3b8' : '#475569', textAlign: 'center', lineHeight: 1.9,
        }}>
          SOURCE REPOSITORY &amp; RELEASES —{' '}
          <a
            href="https://github.com/ravichandrareddy-projects/SDES_desktop"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: CYAN, textDecoration: 'underline' }}
          >
            github.com/ravichandrareddy-projects/SDES_desktop
          </a>
          <br />
          <code style={{ color: isDark ? '#cbd5e1' : '#334155' }}>pnpm install &amp;&amp; pnpm tauri build</code>
          <br />Outputs native installers: Windows (.exe / .msi) · Linux (.deb / .rpm) · macOS (.app / .dmg)
        </div>
        <p style={{ color: isDark ? '#64748b' : '#64748b', textAlign: 'center', maxWidth: '520px', lineHeight: '2.0', fontSize: '15px', fontFamily: "'Inter', sans-serif" }}>
          The difference between dreams and achievements is not talent. Not time. Not luck.<br />
          It is execution — disciplined, enforced, and repeated until it becomes who you are.
        </p>
      </section>
    </div>
  );
}

function AppContent() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const CYAN = '#00f0ff';

  return (
    <main style={{
      background: 'transparent',
      minHeight: '100svh', position: 'relative', overflowX: 'hidden',
    }}>
      <Navbar />
      <GlobalBackground />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/setup" element={<SetupGuidePage />} />
        <Route path="/possibilities" element={<PossibilitiesPage />} />
      </Routes>


      {/* ── Footer ── */}
      <footer id="site-footer" style={{
        width: '100%', padding: '80px 40px', textAlign: 'center',
        borderTop: isDark ? '1px solid rgba(255,255,255,0.05)' : '1px solid rgba(0,0,0,0.08)',
        background: 'transparent',
      }}>
        <h2 style={{
          fontFamily: "'Outfit', sans-serif", fontWeight: 900,
          fontSize: '32px', letterSpacing: '-0.02em', marginBottom: '16px',
          color: isDark ? '#ffffff' : '#1e293b'
        }}>
          S<span style={{ color: CYAN }}>D</span>ES
        </h2>
        <div style={{ color: isDark ? '#64748b' : '#64748b', fontSize: '12px', letterSpacing: '0.3em', marginBottom: '24px', textTransform: 'uppercase' as const, fontWeight: 600 }}>
          Strict · Discipline · Ego · System
        </div>
        <div style={{ color: isDark ? '#334155' : '#94a3b8', fontSize: '12px' }}>© 2025 SDES. All rights reserved.</div>
      </footer>
    </main>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
