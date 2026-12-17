import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Copy, Check, Monitor, Terminal, Apple } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export type DownloadPlatform = 'windows' | 'linux' | 'macos';

interface PlatformOption {
  id: string;
  label: string;
  fileLabel: string;
  downloadUrl: string;
  command: string;
  note: string;
}

interface PlatformConfig {
  title: string;
  subtitle: string;
  accent: string;
  Icon: typeof Monitor;
  options: PlatformOption[];
}

interface DownloadModalProps {
  platform: DownloadPlatform | null;
  onClose: () => void;
}

export default function DownloadModal({ platform, onClose }: DownloadModalProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [selectedId, setSelectedId] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const origin = typeof window !== 'undefined' ? window.location.origin : '';

  const configs: Record<DownloadPlatform, PlatformConfig> = {
    windows: {
      title: 'Download for Windows',
      subtitle: 'Windows 10 / 11 · 64-bit Desktop Enforcer',
      accent: '#00f0ff',
      Icon: Monitor,
      options: [
        {
          id: 'win-exe',
          label: 'Installer (.exe)',
          fileLabel: 'Download SDES_V3_Setup.exe',
          downloadUrl: '/SDES_V3_Setup.exe',
          command: `Invoke-WebRequest -Uri "${origin}/SDES_V3_Setup.exe" -OutFile "SDES_V3_Setup.exe"; Start-Process ".\\SDES_V3_Setup.exe"`,
          note: 'Run PowerShell as Administrator if Windows Defender SmartScreen prompts on first install.',
        },
      ],
    },
    linux: {
      title: 'Download for Linux',
      subtitle: 'Native x86_64 Packages & Terminal Commands',
      accent: '#22c55e',
      Icon: Terminal,
      options: [
        {
          id: 'linux-deb',
          label: 'Debian / Ubuntu (.deb)',
          fileLabel: 'Download SDES_V3_amd64.deb',
          downloadUrl: '/SDES_V3_amd64.deb',
          command: `curl -fLO "${origin}/SDES_V3_amd64.deb" && sudo apt install -y ./SDES_V3_amd64.deb`,
          note: 'Works cleanly on Ubuntu, Debian, Pop!_OS, and Linux Mint.',
        },
        {
          id: 'linux-rpm',
          label: 'RHEL / Fedora (.rpm)',
          fileLabel: 'Download SDES_V3_x86_64.rpm',
          downloadUrl: '/SDES_V3_x86_64.rpm',
          command: `curl -fLO "${origin}/SDES_V3_x86_64.rpm" && sudo dnf install -y ./SDES_V3_x86_64.rpm`,
          note: 'For openSUSE, run: sudo zypper install -y ./SDES_V3_x86_64.rpm',
        },
        {
          id: 'linux-auto',
          label: '1-Line Auto Install',
          fileLabel: 'Download install-sdes-linux.sh',
          downloadUrl: '/install-sdes-linux.sh',
          command: `curl -fsSL "${origin}/install-sdes-linux.sh" | SDES_SITE_URL="${origin}" bash`,
          note: 'Auto-detects apt, dnf, or zypper and installs the matching package.',
        },
      ],
    },
    macos: {
      title: 'Download for macOS',
      subtitle: 'Apple Silicon & Intel · Installs SDES V3.app',
      accent: '#a78bfa',
      Icon: Apple,
      options: [
        {
          id: 'mac-cmd',
          label: 'macOS Installer (.command)',
          fileLabel: 'Download install-sdes-mac.command',
          downloadUrl: '/install-sdes-mac.command',
          command: `curl -fsSL "${origin}/install-sdes-mac.command" -o install-sdes-mac.command && chmod +x install-sdes-mac.command && ./install-sdes-mac.command`,
          note: 'Installs SDES V3.app into /Applications cleanly via Terminal.',
        },
      ],
    },
  };

  useEffect(() => {
    if (!platform) return;
    setSelectedId(configs[platform].options[0].id);
    setCopied(false);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [platform, onClose]);

  if (!platform) return null;

  const cfg = configs[platform];
  const activeOption = cfg.options.find(o => o.id === selectedId) ?? cfg.options[0];
  const Icon = cfg.Icon;

  const handleCopy = () => {
    void navigator.clipboard?.writeText(activeOption.command).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 10050,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px',
          background: 'rgba(2, 6, 16, 0.76)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          onClick={e => e.stopPropagation()}
          style={{
            width: '100%',
            maxWidth: '580px',
            maxHeight: '90svh',
            overflowY: 'auto',
            borderRadius: '22px',
            padding: 'clamp(18px, 4vw, 28px)',
            background: isDark ? 'rgba(9, 13, 24, 0.95)' : 'rgba(255, 255, 255, 0.98)',
            border: `1px solid ${isDark ? `${cfg.accent}35` : `${cfg.accent}45`}`,
            boxShadow: `0 28px 70px rgba(0, 0, 0, 0.65), 0 0 40px ${cfg.accent}18`,
            color: isDark ? '#ffffff' : '#0f172a',
          }}
        >
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '16px', marginBottom: '22px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div style={{
                padding: '11px',
                borderRadius: '12px',
                background: `${cfg.accent}16`,
                border: `1px solid ${cfg.accent}35`,
                color: cfg.accent,
                display: 'flex',
              }}>
                <Icon size={24} />
              </div>
              <div>
                <h3 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: '21px', margin: 0 }}>
                  {cfg.title}
                </h3>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: isDark ? '#94a3b8' : '#64748b', margin: '3px 0 0' }}>
                  {cfg.subtitle}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close download modal"
              style={{
                padding: '7px',
                borderRadius: '10px',
                cursor: 'pointer',
                background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.06)',
                border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.12)'}`,
                color: isDark ? '#94a3b8' : '#475569',
                display: 'flex',
              }}
            >
              <X size={18} />
            </button>
          </div>

          {/* Dedicated Variant Switcher (e.g., .deb / .rpm / 1-line for Linux) */}
          {cfg.options.length > 1 && (
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px',
              padding: '5px',
              borderRadius: '12px',
              marginBottom: '20px',
              background: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(15,23,42,0.04)',
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)'}`,
            }}>
              {cfg.options.map(opt => {
                const active = opt.id === activeOption.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(opt.id);
                      setCopied(false);
                    }}
                    style={{
                      flex: '1 1 auto',
                      padding: '9px 12px',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '12.5px',
                      fontWeight: 700,
                      border: active ? `1px solid ${cfg.accent}55` : '1px solid transparent',
                      background: active ? `${cfg.accent}1f` : 'transparent',
                      color: active ? cfg.accent : (isDark ? '#94a3b8' : '#475569'),
                      transition: 'all 0.16s ease',
                    }}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          )}

          {/* Direct 1-File Download CTA */}
          <a
            href={activeOption.downloadUrl}
            download
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              width: '100%',
              padding: '13px 20px',
              borderRadius: '12px',
              textDecoration: 'none',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 700,
              fontSize: '14px',
              background: isDark ? '#ffffff' : '#0f172a',
              color: isDark ? '#000000' : '#ffffff',
              boxShadow: `0 8px 28px ${cfg.accent}25`,
              marginBottom: '18px',
            }}
          >
            <Download size={17} />
            {activeOption.fileLabel}
          </a>

          {/* Dedicated Terminal Command */}
          <div style={{
            padding: '16px',
            borderRadius: '14px',
            background: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(15,23,42,0.04)',
            border: `1px solid ${isDark ? 'rgba(255,255,255,0.09)' : 'rgba(15,23,42,0.1)'}`,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
              <span style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '10.5px',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: cfg.accent,
              }}>
                Install via Terminal
              </span>
              <button
                type="button"
                onClick={handleCopy}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '4px 10px',
                  borderRadius: '7px',
                  cursor: 'pointer',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '10.5px',
                  fontWeight: 700,
                  background: copied ? `${cfg.accent}22` : (isDark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.08)'),
                  border: `1px solid ${copied ? `${cfg.accent}60` : (isDark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.15)')}`,
                  color: copied ? cfg.accent : (isDark ? '#cbd5e1' : '#334155'),
                }}
              >
                {copied ? <Check size={12} /> : <Copy size={12} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <code style={{
              display: 'block',
              padding: '11px 13px',
              borderRadius: '9px',
              background: isDark ? 'rgba(0, 0, 0, 0.55)' : '#0f172a',
              color: '#e2e8f0',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '11.5px',
              lineHeight: 1.55,
              overflowX: 'auto',
              whiteSpace: 'nowrap',
            }}>
              {activeOption.command}
            </code>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '12px',
              color: isDark ? '#94a3b8' : '#64748b',
              margin: '10px 0 0',
              lineHeight: 1.5,
            }}>
              {activeOption.note}
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
