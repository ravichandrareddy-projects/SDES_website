import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Monitor, Apple, Terminal, Globe, Smartphone } from 'lucide-react';
import { Routes, Route, Link } from 'react-router-dom';

import { ThemeProvider, useTheme } from './context/ThemeContext';
import GlobalBackground from './components/GlobalBackground';
import DownloadCard from './components/DownloadCard';
import DownloadModal, { type DownloadPlatform } from './components/DownloadModal';
import Hero from './components/Hero';
import WorkflowSection from './components/WorkflowSection';
import CanvasSequence from './components/CanvasSequence';
import Navbar from './components/Navbar';
import SdesWordmark from './components/SdesWordmark';
import SetupGuidePage from './pages/SetupGuidePage';
import PossibilitiesPage from './pages/PossibilitiesPage';
import LoginPage from './pages/LoginPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';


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
      padding: 'clamp(72px, 10vw, 120px) clamp(16px, 5vw, 48px)', background: 'transparent',
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', maxWidth: '1200px', width: '100%' }}>
        <motion.div
          initial={{ opacity: 0, y: -30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          style={{ textAlign: 'center', marginBottom: 'clamp(36px, 7vh, 72px)', width: '100%' }}
        >
          <SectionBadge text={badge} color={badgeColor} />
          <h2 style={{
            fontFamily: "'Outfit', sans-serif", fontWeight: 900,
            fontSize: 'clamp(2.2rem, 6vw, 5rem)', letterSpacing: '-0.03em', lineHeight: 1.05,
            color: isDark ? '#ffffff' : '#0f172a',
            marginTop: '20px'
          }}>
            {title}{' '}
            <span style={{ color: accentColor }}>{accentWord}</span>
          </h2>
        </motion.div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
          gap: 'clamp(16px, 3vw, 32px)', width: '100%'
        }}>
          {paragraphs.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              style={{
                padding: 'clamp(22px, 4vw, 40px)', borderRadius: '24px',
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

function Home() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const CYAN = '#00f0ff';
  const PINK = '#ff0055';
  const [selectedPlatform, setSelectedPlatform] = useState<DownloadPlatform | null>(null);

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
        <TextSection badge="Discipline Enforcement OS" badgeColor={CYAN} title="SDOES V3: The Full" accentWord="System" accentColor={CYAN}
          paragraphs={["SDOES is not a productivity app. It is a personal enforcement operating system — built for those who are tired of managing themselves manually.", "SDOES manages it for you. Automatically, relentlessly, without negotiation. Four systems. One mission. Total focus. Total discipline. Total control.", "Your goals do not wait for motivation. SDOES makes sure you never have to wait either."]} />
      </div>

      <CanvasSequence folderPath="/frames/STRICT_FRAMES" frameCount={120} pinDuration={2500} />
      <TextSection badge="Enforcement Layer 01" badgeColor={CYAN} title="S - Strict" accentWord="Mode" accentColor={CYAN}
        paragraphs={["You are now in a restricted environment. Think of it as a locked room built entirely for one purpose — your work.", "No social media. No entertainment. No browser tabs that don't serve your mission. SDOES enforces this boundary automatically.", "You will sit. You will focus. You will complete what you started. Not because you feel motivated, but because the system leaves you no other option.", "This is not restriction. This is the architecture of achievement."]} />

      <CanvasSequence folderPath="/frames/DISCIPLINE_FRAMES" frameCount={120} pinDuration={2500} />
      <TextSection badge="Consistency Protocol" badgeColor="#a5b4fc" title="D - Discipline" accentWord="Engine" accentColor={isDark ? '#a5b4fc' : '#6366f1'}
        paragraphs={["Motivation is a feeling. Feelings are unreliable. Systems are not.", "SDOES does not ask how you feel today. It asks what is scheduled for today. Then it makes sure you do it.", "Every day you open SDOES — your schedule is already waiting. Your tasks are already loaded. Your session has already begun.", "One session builds a habit. One habit builds an identity. One identity changes everything. You will not miss a day."]} />

      <CanvasSequence folderPath="/frames/EGO_FRAMES" frameCount={150} pinDuration={3000} />
      <TextSection badge="Threat Termination" badgeColor={PINK} title="E - EGO" accentWord="Enforcer" accentColor={PINK}
        paragraphs={["Your schedule is protected by EGO. EGO does not negotiate. EGO does not warn twice.", "Your time is not a resource to be wasted. Your mission cannot afford interruption.", "EGO treats every distraction as a threat — and eliminates every threat without mercy.", "This is not parental control. This is your own ambition, enforced by code."]} />

      <CanvasSequence folderPath="/frames/SYSTEM_FRAMES" frameCount={150} pinDuration={3000} />
      <TextSection badge="Core System Status" badgeColor="#00FF41" title="S - The Full" accentWord="System" accentColor="#00FF41"
        paragraphs={["Strict, Discipline, Ego — all running. The system is not four features. It is one organism.", "You open your laptop — SDOES is already waiting. You open your browser — SDOES is already watching.", "There is no gap between sessions. There is no gap between your goals and your execution.", "SDOES is not something you use. SDOES is something you live inside."]} />

      {/* ── Download ── */}
      <section id="download-section" style={{
        position: 'relative', width: '100%', display: 'flex',
        flexDirection: 'column', alignItems: 'center',
        padding: 'clamp(72px, 10vw, 120px) clamp(16px, 4vw, 40px)', background: 'transparent',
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
        <p style={{ color: isDark ? '#64748b' : '#64748b', fontSize: '16px', marginBottom: 'clamp(36px, 6vw, 64px)', textAlign: 'center', fontFamily: "'Inter', sans-serif" }}>
          Let SDOES build the discipline.
        </p>

        {/* Primary Desktop Platforms: Windows, Linux, macOS (clean cards — click opens dedicated OS download & commands) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
          gap: '20px', maxWidth: '1280px', width: '100%', marginBottom: '20px',
        }}>
          <DownloadCard
            title="Windows 10 / 11"
            subtitle="Full desktop enforcement agent (.exe) for maximum focus and system-level lockdown."
            status="AVAILABLE"
            icon={Monitor}
            accentColor={CYAN}
            buttonText="Download for Windows"
            onClick={() => setSelectedPlatform('windows')}
          />
          <DownloadCard
            title="Linux"
            subtitle="Native 64-bit .deb & .rpm packages with dedicated Ubuntu, Debian, RHEL & Fedora install commands."
            status="AVAILABLE"
            icon={Terminal}
            accentColor="#22c55e"
            buttonText="Download for Linux"
            onClick={() => setSelectedPlatform('linux')}
          />
          <DownloadCard
            title="macOS (MacBook)"
            subtitle="1-click macOS installer — installs SDOES V3.app into /Applications on Apple Silicon & Intel."
            status="AVAILABLE"
            icon={Apple}
            accentColor="#a78bfa"
            buttonText="Download for macOS"
            onClick={() => setSelectedPlatform('macos')}
          />
        </div>

        {/* Companion Downloads */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
          gap: '20px', maxWidth: '848px', width: '100%', marginBottom: '48px',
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

        <DownloadModal
          platform={selectedPlatform}
          onClose={() => setSelectedPlatform(null)}
        />

        <div style={{ width: '100%', maxWidth: '500px', height: '1px', background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.08)', marginBottom: '40px' }} />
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
        <Route path="/login" element={<LoginPage />} />
        <Route path="/privacy" element={<PrivacyPolicyPage />} />
        <Route path="/terms" element={<TermsPage />} />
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
          <SdesWordmark />
        </h2>
        <div style={{ color: isDark ? '#64748b' : '#64748b', fontSize: 12, letterSpacing: '0.26em', marginBottom: '24px', textTransform: 'uppercase' as const, fontWeight: 600 }}>
          Strict · Discipline · <span className="sdes-logo-letter-e">O</span>bsessed · <span className="sdes-logo-letter-e">E</span>go · System
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap', marginBottom: '16px', fontSize: '12.5px', fontWeight: 600 }}>
          <Link to="/privacy" style={{ color: isDark ? '#94a3b8' : '#475569', textDecoration: 'none' }}>Privacy Policy</Link>
          <span style={{ color: isDark ? '#334155' : '#cbd5e1' }}>·</span>
          <Link to="/terms" style={{ color: isDark ? '#94a3b8' : '#475569', textDecoration: 'none' }}>Terms &amp; Conditions</Link>
          <span style={{ color: isDark ? '#334155' : '#cbd5e1' }}>·</span>
          <a href="mailto:valtoyreddy@gmail.com" style={{ color: isDark ? '#94a3b8' : '#475569', textDecoration: 'none' }}>Contact</a>
        </div>
        <div style={{ color: isDark ? '#334155' : '#94a3b8', fontSize: '12px' }}>© 2026 SDOES. All rights reserved.</div>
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
