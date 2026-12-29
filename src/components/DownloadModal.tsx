import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Copy, Check, Monitor, Terminal, Apple, ShieldCheck, KeyRound } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const TESTER_ACCESS_HASHES = new Set<string>([
  '4c0db386e3cd227e56c4f691e7692aa9eb836567c4e7bca9cb051a16788991c7',
  '43d59aa31f3e98c3cf6a261521b2ae41e42325cd9742e904d6237568e674a176',
  'e9998091c3783467aab396249512d305540c62687697a5cd5307aa6235cd2d29',
  '18c53e8de859329f87be8a4802d6b7571cf1f9c361fada4249dfdf331facd32a',
  '71d614bc3295d40ddea61f31b32174fadcf3001cb0c686ada6a6b86c1711f642',
  'fa348dcecbf808e2c20445939647e4f0ba2cc9915a8b8f0b968cfb01082e8bae',
]);

const WEBSITE_TESTER_KEY = 'sdes_website_tester_hash';

function formatTesterCode(raw: string): string {
  const clean = raw.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12);
  const parts = clean.match(/.{1,4}/g) ?? [];
  return parts.join('-');
}

async function sha256Hex(text: string): Promise<string> {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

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
  const [testerUnlocked, setTesterUnlocked] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(WEBSITE_TESTER_KEY);
      return !!saved && TESTER_ACCESS_HASHES.has(saved);
    } catch {
      return false;
    }
  });
  const [codeInput, setCodeInput] = useState('');
  const [codeError, setCodeError] = useState<string | null>(null);
  const [verifyingCode, setVerifyingCode] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState<boolean>(false);

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = formatTesterCode(codeInput);
    if (normalized.length !== 14) {
      setCodeError('Enter a valid 12-character code (XXXX-XXXX-XXXX)');
      return;
    }
    setVerifyingCode(true);
    setCodeError(null);
    try {
      const hash = await sha256Hex(normalized);
      if (TESTER_ACCESS_HASHES.has(hash)) {
        try {
          window.localStorage.setItem(WEBSITE_TESTER_KEY, hash);
        } catch {}
        setTesterUnlocked(true);
      } else {
        setCodeError('Invalid tester access code');
      }
    } catch {
      setCodeError('Verification failed — please try again');
    } finally {
      setVerifyingCode(false);
    }
  };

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

          {!testerUnlocked ? (
            <form
              onSubmit={e => void handleVerifyCode(e)}
              style={{
                padding: '18px',
                borderRadius: '14px',
                background: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(15,23,42,0.04)',
                border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.12)'}`,
                marginBottom: '14px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <ShieldCheck size={16} color={cfg.accent} />
                <span style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '13.5px',
                  fontWeight: 700,
                  color: isDark ? '#ffffff' : '#0f172a',
                }}>
                  Tester Access Code Required
                </span>
              </div>
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '12.5px',
                lineHeight: 1.5,
                margin: '0 0 12px',
                color: isDark ? '#94a3b8' : '#475569',
              }}>
                Enter your 12-character tester code (<code>XXXX-XXXX-XXXX</code>) to unlock {cfg.title.replace('Download for ', '')} builds.
              </p>
              <div style={{ position: 'relative', marginBottom: '10px' }}>
                <KeyRound
                  size={15}
                  color={isDark ? '#64748b' : '#94a3b8'}
                  style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
                />
                <input
                  autoFocus
                  type="text"
                  value={codeInput}
                  onChange={e => {
                    setCodeInput(formatTesterCode(e.target.value));
                    if (codeError) setCodeError(null);
                  }}
                  placeholder="XXXX-XXXX-XXXX"
                  maxLength={14}
                  spellCheck={false}
                  autoComplete="off"
                  style={{
                    width: '100%',
                    padding: '11px 12px 11px 36px',
                    borderRadius: '10px',
                    background: isDark ? 'rgba(0,0,0,0.45)' : '#ffffff',
                    border: `1.5px solid ${codeError ? '#ef4444' : `${cfg.accent}55`}`,
                    color: isDark ? '#ffffff' : '#0f172a',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '14px',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    outline: 'none',
                    boxSizing: 'border-box',
                  }}
                />
              </div>
              {codeError && (
                <div style={{ color: '#ef4444', fontSize: '12px', fontWeight: 600, marginBottom: '10px', fontFamily: "'Inter', sans-serif" }}>
                  {codeError}
                </div>
              )}
              <button
                type="submit"
                disabled={verifyingCode}
                style={{
                  width: '100%',
                  padding: '12px 18px',
                  borderRadius: '10px',
                  border: 'none',
                  cursor: verifyingCode ? 'wait' : 'pointer',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 700,
                  fontSize: '13.5px',
                  background: isDark ? '#ffffff' : '#0f172a',
                  color: isDark ? '#000000' : '#ffffff',
                }}
              >
                {verifyingCode ? 'Verifying…' : 'Unlock Downloads'}
              </button>
            </form>
          ) : (
            <>
          {/* Privacy Policy, Monitoring Disclosure & Terms */}
          <div style={{
            padding: '14px 16px',
            borderRadius: '14px',
            background: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(15,23,42,0.04)',
            border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.12)'}`,
            marginBottom: '14px',
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '7px',
              marginBottom: '8px',
              fontFamily: "'Inter', sans-serif",
              fontSize: '12.5px',
              fontWeight: 700,
              color: isDark ? '#ffffff' : '#0f172a',
            }}>
              <ShieldCheck size={15} color={cfg.accent} />
              Privacy Policy &amp; Terms (Required Before Download)
            </div>
            <div style={{
              maxHeight: '126px',
              overflowY: 'auto',
              padding: '10px 12px',
              borderRadius: '9px',
              background: isDark ? 'rgba(0,0,0,0.4)' : '#ffffff',
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.09)'}`,
              fontFamily: "'Inter', sans-serif",
              fontSize: '11.5px',
              lineHeight: 1.55,
              color: isDark ? '#cbd5e1' : '#334155',
            }}>
              <p style={{ margin: '0 0 6px' }}><strong>1. Local-First Privacy:</strong> Schedules, focus history, rules, and workspace snapshots stay locally on your device (SQLite). Passwords and API keys are protected with Argon2 and your OS secure store. SDES does not sell data, run ad trackers, log keystrokes, or record screenshots.</p>
              <p style={{ margin: '0 0 6px' }}><strong>2. Local Focus Monitoring:</strong> To enforce active focus rules, SDES checks running apps and the active foreground window. Depending on Settings &gt; Focus Engine, it either closes blocked apps (<em>Close app</em>) or covers them with an overlay without closing them (<em>Block app</em>). The optional browser extension connects only to <code>127.0.0.1:4721</code>.</p>
              <p style={{ margin: '0 0 6px' }}><strong>3. Optional BYOK AI &amp; Mobile Pairing:</strong> AI requests go to your chosen provider only when you provide an API key and invoke AI features. Android pairing is optional over your local network.</p>
              <p style={{ margin: 0 }}><strong>4. Pre-Release License &amp; Control:</strong> Provided as-is for authorized tester evaluation. You can pause rules, clear local data, or uninstall anytime via Windows Settings &gt; Installed Apps. The full Privacy Policy &amp; EULA is also shown inside the Windows installer before setup.</p>
            </div>
            <label style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '9px',
              marginTop: '10px',
              cursor: 'pointer',
              fontFamily: "'Inter', sans-serif",
              fontSize: '12px',
              lineHeight: 1.4,
              color: isDark ? '#e2e8f0' : '#1e293b',
            }}>
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={e => setAcceptedTerms(e.target.checked)}
                style={{ marginTop: '2px', accentColor: cfg.accent, cursor: 'pointer' }}
              />
              <span>I have read and accept the Privacy Policy, Local Monitoring Disclosure, and Terms of Use.</span>
            </label>
          </div>

          {/* Direct 1-File Download CTA */}
          <a
            href={acceptedTerms ? activeOption.downloadUrl : undefined}
            download={acceptedTerms ? true : undefined}
            aria-disabled={!acceptedTerms}
            onClick={e => {
              if (!acceptedTerms) e.preventDefault();
            }}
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
              boxShadow: acceptedTerms ? `0 8px 28px ${cfg.accent}25` : 'none',
              opacity: acceptedTerms ? 1 : 0.45,
              cursor: acceptedTerms ? 'pointer' : 'not-allowed',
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
            opacity: acceptedTerms ? 1 : 0.45,
            pointerEvents: acceptedTerms ? 'auto' : 'none',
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
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
