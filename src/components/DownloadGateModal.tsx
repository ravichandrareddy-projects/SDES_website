import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, KeyRound, LogIn, ShieldCheck, X } from 'lucide-react';
import { loadWebSession, type WebAuthSession } from '../lib/supabaseConfig';

/** Exact 6 SHA-256 tester access code hashes carried over from the previous website. */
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
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function isTesterUnlocked(): boolean {
  try {
    const saved = window.localStorage.getItem(WEBSITE_TESTER_KEY);
    return !!saved && TESTER_ACCESS_HASHES.has(saved);
  } catch {
    return false;
  }
}

function triggerDownload(url: string) {
  const a = document.createElement('a');
  a.href = url;
  a.setAttribute('download', '');
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export interface DownloadRequest {
  url: string;
  label: string;
}

/**
 * Global Download Gate:
 *  - If user is signed in AND tester code is already unlocked → downloads immediately.
 *  - Otherwise opens the modal: Step 1 (Sign In via Supabase) → Step 2 (Tester Access Code).
 */
export function requestGatedDownload(e: React.MouseEvent, url: string, label: string) {
  e.preventDefault();
  const user = loadWebSession();
  if (user && isTesterUnlocked()) {
    triggerDownload(url);
    return;
  }
  window.dispatchEvent(
    new CustomEvent<DownloadRequest>('sdes-request-download', { detail: { url, label } }),
  );
}

export default function DownloadGateModal() {
  const navigate = useNavigate();
  const [req, setReq] = useState<DownloadRequest | null>(null);
  const [webUser, setWebUser] = useState<WebAuthSession | null>(() => loadWebSession());
  const [unlocked, setUnlocked] = useState<boolean>(() => isTesterUnlocked());
  const [codeInput, setCodeInput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [verifying, setVerifying] = useState(false);

  useEffect(() => {
    const onAuth = () => setWebUser(loadWebSession());
    const onRequest = (ev: Event) => {
      const detail = (ev as CustomEvent<DownloadRequest>).detail;
      if (!detail?.url) return;
      setWebUser(loadWebSession());
      setUnlocked(isTesterUnlocked());
      setError(null);
      setCodeInput('');
      setReq(detail);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setReq(null);
    };

    window.addEventListener('sdes-web-auth-changed', onAuth);
    window.addEventListener('storage', onAuth);
    window.addEventListener('sdes-request-download', onRequest);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('sdes-web-auth-changed', onAuth);
      window.removeEventListener('storage', onAuth);
      window.removeEventListener('sdes-request-download', onRequest);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  if (!req) return null;

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = formatTesterCode(codeInput);
    if (normalized.length !== 14) {
      setError('Enter a valid 12-character code (XXXX-XXXX-XXXX)');
      return;
    }
    setVerifying(true);
    setError(null);
    try {
      const hash = await sha256Hex(normalized);
      if (TESTER_ACCESS_HASHES.has(hash)) {
        try {
          window.localStorage.setItem(WEBSITE_TESTER_KEY, hash);
        } catch {
          /* ignore */
        }
        setUnlocked(true);
        triggerDownload(req.url);
      } else {
        setError('Invalid tester access code');
      }
    } catch {
      setError('Verification failed — please try again');
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Download access verification"
      onClick={() => setReq(null)}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10050,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        background: 'rgba(2, 6, 16, 0.78)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '460px',
          borderRadius: '20px',
          padding: '24px',
          background: 'rgba(9, 13, 24, 0.96)',
          border: '1px solid rgba(0, 229, 255, 0.28)',
          boxShadow: '0 28px 70px rgba(0, 0, 0, 0.65), 0 0 36px rgba(0, 229, 255, 0.14)',
          color: '#fff',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShieldCheck size={20} color="#00e5ff" />
            <strong style={{ fontSize: '16px', fontFamily: "'Outfit', sans-serif" }}>
              {req.label}
            </strong>
          </div>
          <button
            type="button"
            onClick={() => setReq(null)}
            aria-label="Close"
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.12)',
              color: '#94a3b8',
              borderRadius: '8px',
              padding: '6px',
              cursor: 'pointer',
              display: 'flex',
            }}
          >
            <X size={16} />
          </button>
        </div>

        {!webUser ? (
          <div style={{ textAlign: 'center', padding: '10px 4px 4px' }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                margin: '0 auto 12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(0, 229, 255, 0.14)',
                border: '1px solid rgba(0, 229, 255, 0.35)',
              }}
            >
              <LogIn size={22} color="#00e5ff" />
            </div>
            <div style={{ fontSize: '16px', fontWeight: 700, marginBottom: '6px' }}>
              Sign In Required to Download
            </div>
            <p style={{ fontSize: '13px', color: '#94a3b8', lineHeight: 1.55, margin: '0 0 18px' }}>
              Please sign in or create a free SDOES account first to download {req.label}.
            </p>
            <button
              type="button"
              onClick={() => {
                try {
                  window.sessionStorage.setItem('sdes_after_login', 'download');
                } catch {
                  /* ignore */
                }
                setReq(null);
                navigate('/login');
              }}
              className="btn btn--primary"
              style={{ width: '100%' }}
            >
              <LogIn size={16} /> Sign In / Create Free Account
            </button>
          </div>
        ) : !unlocked ? (
          <form onSubmit={(e) => void handleVerify(e)}>
            <p style={{ fontSize: '13px', color: '#94a3b8', lineHeight: 1.55, margin: '0 0 12px' }}>
              Signed in as <strong style={{ color: '#e2e8f0' }}>{webUser.email}</strong>. Enter your
              12-character tester access code (<code>XXXX-XXXX-XXXX</code>) to unlock downloads.
            </p>
            <div style={{ position: 'relative', marginBottom: '10px' }}>
              <KeyRound
                size={15}
                color="#64748b"
                style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
              />
              <input
                autoFocus
                type="text"
                value={codeInput}
                onChange={(e) => {
                  setCodeInput(formatTesterCode(e.target.value));
                  if (error) setError(null);
                }}
                placeholder="XXXX-XXXX-XXXX"
                maxLength={14}
                spellCheck={false}
                autoComplete="off"
                style={{
                  width: '100%',
                  padding: '11px 12px 11px 36px',
                  borderRadius: '10px',
                  background: 'rgba(0,0,0,0.45)',
                  border: `1.5px solid ${error ? '#ef4444' : 'rgba(0,229,255,0.4)'}`,
                  color: '#fff',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '14px',
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
              />
            </div>
            {error && (
              <div style={{ color: '#f87171', fontSize: '12px', fontWeight: 600, marginBottom: '10px' }}>
                {error}
              </div>
            )}
            <button type="submit" disabled={verifying} className="btn btn--primary" style={{ width: '100%' }}>
              {verifying ? 'Verifying…' : 'Unlock & Download'}
            </button>
          </form>
        ) : (
          <div style={{ textAlign: 'center', padding: '10px 4px 4px' }}>
            <div style={{ color: '#4ade80', fontWeight: 700, fontSize: '15px', marginBottom: '6px' }}>
              Download Unlocked!
            </div>
            <p style={{ fontSize: '12.5px', color: '#94a3b8', margin: '0 0 16px' }}>
              If your download didn&apos;t start automatically, click below.
            </p>
            <a
              href={req.url}
              download
              className="btn btn--primary"
              style={{ width: '100%' }}
              onClick={() => setReq(null)}
            >
              <Download size={16} /> Download {req.label}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
