import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import GlobalBackground from '../components/GlobalBackground';
import Navbar from '../components/Navbar';
import { Download } from 'lucide-react';

interface Step {
  num: string;
  title: string;
  desc: string;
  detail: string;
  badge: string;
  color: string;
  extraList?: string[];
}

const steps: Step[] = [
  {
    num: '01',
    title: 'Download SDOES Packages',
    badge: 'Acquisition',
    color: '#00f0ff',
    desc: 'Pick your OS installer (Windows, Linux, or macOS) and the Browser Extension ZIP.',
    detail: 'Download SDES_V3_Setup.exe (Windows), SDES_V3_amd64.deb / SDES_V3_x86_64.rpm (Linux), or install-sdes-mac.command (macOS) along with sdes-browser-extension.zip for web blocking.',
  },
  {
    num: '02',
    title: 'Install SDOES on Windows, Linux, or macOS',
    badge: 'Installation',
    color: '#a5b4fc',
    desc: 'Run the 1-file installer or paste the terminal command for your OS.',
    detail: 'Follow the instructions for your operating system:',
    extraList: [
      'Windows: Double-click SDES_V3_Setup.exe and approve Administrator access for process & host enforcement.',
      'Linux (Debian/Ubuntu): sudo apt install -y ./SDES_V3_amd64.deb',
      'Linux (RHEL/Fedora): sudo dnf install -y ./SDES_V3_x86_64.rpm',
      'macOS (Terminal 1-liner or double-click install-sdes-mac.command): chmod +x install-sdes-mac.command && ./install-sdes-mac.command',
    ],
  },
  {
    num: '03',
    title: 'Install & Retain Chrome Extension',
    badge: 'Web Enforcement',
    color: '#ff0055',
    desc: 'Load the extension unpacked into Chrome/Edge and keep it active.',
    detail: 'Follow these exact steps to load and keep your browser extension active without Chrome removing it:',
    extraList: [
      '1. Extract sdes-browser-extension.zip into a permanent folder (e.g., C:\\SDES_Extension or C:\\Program Files\\SDOES\\Extension). Do NOT leave it in temporary Download folders.',
      '2. Open Google Chrome (or Edge/Brave/Opera) and type chrome://extensions/ in the URL bar.',
      '3. Toggle Developer Mode ON in the top-right corner.',
      '4. Click Load Unpacked at the top-left and pick your extracted sdes-browser-extension folder.',
      '5. Pin the extension to your toolbar. Keep the extracted folder intact so Chrome retains the extension across reboots.',
    ],
  },
  {
    num: '04',
    title: 'Mobile Companion Sync (Optional)',
    badge: 'Optional Hardware Sync',
    color: '#00FF41',
    desc: 'Optionally pair your Android app or run standalone on PC.',
    detail: 'Mobile pairing is entirely optional. SDOES V3 Desktop Enforcer runs 100% independently on your PC. If desired, click "Pair Mobile (Optional)" in the desktop sidebar to sync focus sessions.',
  },
  {
    num: '05',
    title: 'Activate EGO & Focus Engine',
    badge: 'Lockdown',
    color: '#ff0055',
    desc: 'Press Enforce. The system takes over.',
    detail: 'Click "Start Enforcement". SDOES immediately activates all configured rules. Blocked apps are killed in under 50ms, restricted sites are redirected to the Cyberpunk warning canvas, and mobile heartbeats monitor total focus.',
  },
];

export default function SetupGuidePage() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const textColor = isDark ? '#94a3b8' : '#475569';
  const headingColor = isDark ? '#ffffff' : '#1e293b';
  const accent = isDark ? '#00f0ff' : '#6366f1';

  return (
    <div style={{
      background: 'transparent',
      color: isDark ? '#ffffff' : '#1e293b',
      minHeight: '100svh',
      fontFamily: "'Inter', system-ui, sans-serif",
    }}>
      <Navbar />
      <GlobalBackground />

      <main style={{ maxWidth: '960px', margin: '0 auto', padding: 'clamp(92px, 12vw, 120px) clamp(16px, 4vw, 40px)' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: 'clamp(40px, 8vw, 80px)' }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            marginBottom: '24px', padding: '6px 18px', borderRadius: '100px',
            background: `${accent}08`, border: `1px solid ${accent}30`, color: accent,
            fontFamily: "'JetBrains Mono', monospace", fontSize: '11px',
            fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase' as const,
          }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: accent, boxShadow: `0 0 8px ${accent}` }} />
            Integration & Setup Guide
          </div>

          <h1 style={{
            fontFamily: "'Outfit', sans-serif", fontWeight: 900,
            fontSize: 'clamp(2.5rem, 5vw, 4rem)', letterSpacing: '-0.02em',
            lineHeight: 1.1, color: headingColor, marginBottom: '20px',
          }}>
            Complete SDOES Setup &{' '}
            <span style={{ color: accent }}>Chrome Rules</span>
          </h1>

          <p style={{
            color: textColor, fontSize: '1.1rem', lineHeight: 1.7,
            maxWidth: '640px', margin: '0 auto',
          }}>
            Step-by-step instructions to install the Windows, Linux, or macOS Desktop Agent, load &amp; keep the Chrome Web Enforcer, and sync your Mobile Companion.
          </p>
        </motion.div>

        {/* Quick Links Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
            gap: '16px',
            marginBottom: '48px',
          }}
        >
          <a
            href="/SDES_V3_Setup.exe"
            download
            style={{
              padding: '24px', borderRadius: '16px',
              background: isDark ? 'rgba(0, 240, 255, 0.05)' : 'rgba(99, 102, 241, 0.05)',
              border: isDark ? '1px solid rgba(0, 240, 255, 0.2)' : '1px solid rgba(99, 102, 241, 0.2)',
              textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '16px',
              transition: 'all 0.2s ease',
            }}
          >
            <Download color="#00f0ff" size={28} />
            <div>
              <div style={{ fontWeight: 800, color: headingColor, fontSize: '16px', fontFamily: "'Outfit', sans-serif" }}>
                Download Desktop Agent (.exe)
              </div>
              <div style={{ fontSize: '13px', color: textColor, marginTop: '2px' }}>
                Windows 10 / 11 Installer
              </div>
            </div>
          </a>

          <a
            href="/SDES_V3_amd64.deb"
            download
            style={{
              padding: '24px', borderRadius: '16px',
              background: isDark ? 'rgba(34, 197, 94, 0.06)' : 'rgba(34, 197, 94, 0.06)',
              border: '1px solid rgba(34, 197, 94, 0.25)',
              textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '16px',
              transition: 'all 0.2s ease',
            }}
          >
            <Download color="#22c55e" size={28} />
            <div>
              <div style={{ fontWeight: 800, color: headingColor, fontSize: '16px', fontFamily: "'Outfit', sans-serif" }}>
                Download Linux (.deb)
              </div>
              <div style={{ fontSize: '13px', color: textColor, marginTop: '2px' }}>
                Debian / Ubuntu (or .rpm from Home)
              </div>
            </div>
          </a>

          <a
            href="/install-sdes-mac.command"
            download
            style={{
              padding: '24px', borderRadius: '16px',
              background: isDark ? 'rgba(167, 139, 250, 0.06)' : 'rgba(139, 92, 246, 0.06)',
              border: '1px solid rgba(167, 139, 250, 0.25)',
              textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '16px',
              transition: 'all 0.2s ease',
            }}
          >
            <Download color="#a78bfa" size={28} />
            <div>
              <div style={{ fontWeight: 800, color: headingColor, fontSize: '16px', fontFamily: "'Outfit', sans-serif" }}>
                Download Mac (.command)
              </div>
              <div style={{ fontSize: '13px', color: textColor, marginTop: '2px' }}>
                macOS 1-File Installer
              </div>
            </div>
          </a>

          <a
            href="/sdes-browser-extension.zip"
            download
            style={{
              padding: '24px', borderRadius: '16px',
              background: isDark ? 'rgba(255, 0, 85, 0.05)' : 'rgba(236, 72, 153, 0.05)',
              border: isDark ? '1px solid rgba(255, 0, 85, 0.2)' : '1px solid rgba(236, 72, 153, 0.2)',
              textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '16px',
              transition: 'all 0.2s ease',
            }}
          >
            <Download color="#ff0055" size={28} />
            <div>
              <div style={{ fontWeight: 800, color: headingColor, fontSize: '16px', fontFamily: "'Outfit', sans-serif" }}>
                Download Extension (.zip)
              </div>
              <div style={{ fontSize: '13px', color: textColor, marginTop: '2px' }}>
                Chromium Unpacked Package
              </div>
            </div>
          </a>
        </motion.div>

        {/* Steps Timeline */}
        <div style={{ position: 'relative' }}>

          {/* Vertical line (desktop/tablet) */}
          <div
            className="hidden sm:block"
            style={{
              position: 'absolute', left: '28px', top: '24px',
              bottom: '24px', width: '2px',
              background: isDark
                ? 'linear-gradient(to bottom, rgba(0,240,255,0.3), rgba(0,240,255,0.05))'
                : 'linear-gradient(to bottom, rgba(99,102,241,0.3), rgba(99,102,241,0.05))',
            }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {steps.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="flex flex-col sm:flex-row gap-3 sm:gap-8 items-start"
              >
                {/* Step circle */}
                <div style={{
                  flexShrink: 0,
                  width: '46px', height: '46px',
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: isDark ? 'rgba(10,10,18,0.9)' : 'rgba(255,255,255,0.9)',
                  border: `2px solid ${step.color}`,
                  boxShadow: `0 0 20px ${step.color}25`,
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: 900, fontSize: '13px',
                  color: step.color,
                  zIndex: 1,
                }}>
                  {step.num}
                </div>

                {/* Content card */}
                <div style={{
                  flex: 1,
                  width: '100%',
                  minWidth: 0,
                  padding: 'clamp(18px, 4vw, 28px) clamp(18px, 4vw, 32px)',
                  borderRadius: '20px',
                  background: isDark ? 'rgba(10,10,18,0.7)' : 'rgba(255,255,255,0.85)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  border: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.08)',
                  boxShadow: isDark ? '0 8px 32px rgba(0,0,0,0.3)' : '0 8px 32px rgba(0,0,0,0.07)',
                }}>
                  {/* Badge */}
                  <div style={{ marginBottom: '12px' }}>
                    <span style={{
                      display: 'inline-block',
                      padding: '3px 12px', borderRadius: '6px',
                      fontSize: '11px', fontFamily: "'JetBrains Mono', monospace",
                      fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' as const,
                      background: `${step.color}10`,
                      border: `1px solid ${step.color}25`,
                      color: step.color,
                    }}>
                      {step.badge}
                    </span>
                  </div>

                  <h2 style={{
                    fontFamily: "'Outfit', sans-serif", fontWeight: 800,
                    fontSize: '22px', letterSpacing: '-0.01em',
                    color: isDark ? '#ffffff' : '#1e293b',
                    marginBottom: '8px',
                  }}>
                    {step.title}
                  </h2>

                  <p style={{
                    color: step.color, fontWeight: 600,
                    fontSize: '14px', marginBottom: '12px',
                    fontFamily: "'Inter', sans-serif",
                  }}>
                    {step.desc}
                  </p>

                  <p style={{
                    color: textColor, lineHeight: '1.75',
                    fontSize: '15px', fontFamily: "'Inter', sans-serif",
                    marginBottom: step.extraList ? '16px' : '0',
                  }}>
                    {step.detail}
                  </p>

                  {step.extraList && (
                    <div style={{
                      display: 'flex', flexDirection: 'column', gap: '10px',
                      padding: '16px 20px', borderRadius: '12px',
                      background: isDark ? 'rgba(0,0,0,0.4)' : 'rgba(0,0,0,0.03)',
                      border: isDark ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(0,0,0,0.06)',
                    }}>
                      {step.extraList.map((item, i) => (
                        <div key={i} style={{
                          fontSize: '13px', fontFamily: "'JetBrains Mono', monospace",
                          color: isDark ? '#e2e8f0' : '#1e293b', lineHeight: '1.6',
                          overflowWrap: 'anywhere', wordBreak: 'break-word',
                        }}>
                          {item}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginTop: '80px' }}
        >
          <p style={{
            color: textColor, fontSize: '16px', marginBottom: '28px',
            fontFamily: "'Inter', sans-serif",
          }}>
            Ready to enforce your goals with SDOES V3?
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href="/SDES_V3_Setup.exe"
              download
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '10px',
                padding: '16px 32px', borderRadius: '14px',
                background: isDark
                  ? 'linear-gradient(135deg, rgba(0,240,255,0.2), rgba(0,240,255,0.06))'
                  : 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(99,102,241,0.07))',
                border: isDark ? '1px solid rgba(0,240,255,0.4)' : '1px solid rgba(99,102,241,0.4)',
                color: isDark ? '#ffffff' : '#1e1b4b',
                fontFamily: "'Inter', sans-serif",
                fontWeight: 700, fontSize: '15px',
                textDecoration: 'none',
                transition: 'all 0.3s',
              }}
            >
              ⬇ Download Desktop App
            </a>
            <a
              href="/sdes-browser-extension.zip"
              download
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '10px',
                padding: '16px 32px', borderRadius: '14px',
                background: isDark
                  ? 'linear-gradient(135deg, rgba(255,0,85,0.2), rgba(255,0,85,0.06))'
                  : 'linear-gradient(135deg, rgba(236,72,153,0.2), rgba(236,72,153,0.07))',
                border: isDark ? '1px solid rgba(255,0,85,0.4)' : '1px solid rgba(236,72,153,0.4)',
                color: isDark ? '#ffffff' : '#831843',
                fontFamily: "'Inter', sans-serif",
                fontWeight: 700, fontSize: '15px',
                textDecoration: 'none',
                transition: 'all 0.3s',
              }}
            >
              ⬇ Download Web Extension ZIP
            </a>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
