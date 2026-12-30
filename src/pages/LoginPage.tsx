import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, LogOut, Mail, Lock, User, ArrowLeft, AlertCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import SdesWordmark from '../components/SdesWordmark';
import {
  SUPABASE_ANON_KEY,
  SUPABASE_URL,
  isSupabaseConfigured,
  loadWebSession,
  saveWebSession,
  type WebAuthSession,
} from '../lib/supabaseConfig';

const DESKTOP_CB_KEY = 'sdes_desktop_login_callback';
const DESKTOP_STATE_KEY = 'sdes_desktop_login_state';

function isSafeLoopbackCallback(raw: string): boolean {
  try {
    const u = new URL(raw);
    return (
      u.protocol === 'http:' &&
      (u.hostname === '127.0.0.1' || u.hostname === 'localhost') &&
      u.pathname === '/auth/callback'
    );
  } catch {
    return false;
  }
}

function parseHashTokens(): { accessToken: string; refreshToken: string } | null {
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash) return null;
  const params = new URLSearchParams(hash);
  const accessToken = params.get('access_token') || '';
  const refreshToken = params.get('refresh_token') || '';
  if (!accessToken) return null;
  return { accessToken, refreshToken };
}

async function fetchSupabaseUser(accessToken: string): Promise<{
  uid: string;
  email: string;
  displayName: string;
  provider: string;
}> {
  const res = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${accessToken}`,
    },
  });
  if (!res.ok) {
    throw new Error('Could not verify your account with Supabase.');
  }
  const data = await res.json();
  const email = String(data.email || '');
  const meta = (data.user_metadata || {}) as Record<string, unknown>;
  const appMeta = (data.app_metadata || {}) as Record<string, unknown>;
  const displayName = String(
    meta.full_name || meta.name || email.split('@')[0] || 'SDOES User',
  );
  const provider = String(appMeta.provider || 'email');
  return { uid: String(data.id || ''), email, displayName, provider };
}

export default function LoginPage() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const navigate = useNavigate();
  const configured = isSupabaseConfigured();

  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [session, setSession] = useState<WebAuthSession | null>(() => loadWebSession());
  const [desktopRedirecting, setDesktopRedirecting] = useState(false);
  const [hasDesktopRequest, setHasDesktopRequest] = useState(false);

  const forwardToDesktop = (sess: WebAuthSession) => {
    const cb = window.sessionStorage.getItem(DESKTOP_CB_KEY) || '';
    const st = window.sessionStorage.getItem(DESKTOP_STATE_KEY) || '';
    if (!cb || !st || !isSafeLoopbackCallback(cb)) return false;

    window.sessionStorage.removeItem(DESKTOP_CB_KEY);
    window.sessionStorage.removeItem(DESKTOP_STATE_KEY);
    setDesktopRedirecting(true);

    const target = new URL(cb);
    target.searchParams.set('state', st);
    target.searchParams.set('access_token', sess.accessToken);
    target.searchParams.set('refresh_token', sess.refreshToken);
    target.searchParams.set('uid', sess.uid);
    target.searchParams.set('email', sess.email);
    target.searchParams.set('name', sess.displayName);
    target.searchParams.set('provider', sess.provider);
    window.location.href = target.toString();
    return true;
  };

  const finishWebLogin = (sess: WebAuthSession) => {
    if (forwardToDesktop(sess)) return;
    try {
      const next = window.sessionStorage.getItem('sdes_after_login');
      if (next === 'download') {
        window.sessionStorage.removeItem('sdes_after_login');
        navigate('/');
        setTimeout(() => document.getElementById('download')?.scrollIntoView({ behavior: 'smooth' }), 180);
      }
    } catch {}
  };

  useEffect(() => {
    const qs = new URLSearchParams(window.location.search);
    const cb = qs.get('callback') || '';
    const st = qs.get('state') || '';
    if (cb && st && isSafeLoopbackCallback(cb)) {
      window.sessionStorage.setItem(DESKTOP_CB_KEY, cb);
      window.sessionStorage.setItem(DESKTOP_STATE_KEY, st);
      setHasDesktopRequest(true);
    } else {
      const savedCb = window.sessionStorage.getItem(DESKTOP_CB_KEY) || '';
      setHasDesktopRequest(Boolean(savedCb && isSafeLoopbackCallback(savedCb)));
    }

    const hashTokens = parseHashTokens();
    if (hashTokens && configured) {
      setBusy(true);
      void fetchSupabaseUser(hashTokens.accessToken)
        .then((user) => {
          const sess: WebAuthSession = {
            ...user,
            accessToken: hashTokens.accessToken,
            refreshToken: hashTokens.refreshToken,
          };
          saveWebSession(sess);
          setSession(sess);
          window.history.replaceState({}, document.title, window.location.pathname);
          finishWebLogin(sess);
        })
        .catch((err) => {
          setError(err instanceof Error ? err.message : String(err));
        })
        .finally(() => setBusy(false));
    } else {
      // If user is already signed in on the website and came from desktop app, offer/complete instantly.
      const existing = loadWebSession();
      if (existing && cb && st && isSafeLoopbackCallback(cb)) {
        forwardToDesktop(existing);
      }
    }
  }, [configured]);

  const handleGoogleSignIn = () => {
    if (!configured) {
      setError('Supabase is not configured yet. Add your Project URL & Anon Key first.');
      return;
    }
    const redirectTo = `${window.location.origin}/login`;
    const authUrl = `${SUPABASE_URL}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(redirectTo)}`;
    window.location.href = authUrl;
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!configured) {
      setError('Supabase is not configured yet. Add your Project URL & Anon Key first.');
      return;
    }
    if (!email.trim() || password.length < 6) {
      setError('Enter a valid email and password (min 6 characters).');
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const endpoint =
        mode === 'signup'
          ? `${SUPABASE_URL}/auth/v1/signup`
          : `${SUPABASE_URL}/auth/v1/token?grant_type=password`;

      const body =
        mode === 'signup'
          ? {
              email: email.trim(),
              password,
              data: { full_name: name.trim() || email.trim().split('@')[0] },
            }
          : { email: email.trim(), password };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: SUPABASE_ANON_KEY,
        },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error_description || data.msg || data.error || 'Authentication failed.');
      }

      const accessToken = String(data.access_token || '');
      const refreshToken = String(data.refresh_token || '');
      if (!accessToken) {
        setError('Account created! Please check your email inbox to confirm your address, then sign in.');
        setMode('signin');
        return;
      }

      const user = await fetchSupabaseUser(accessToken);
      const sess: WebAuthSession = {
        ...user,
        accessToken,
        refreshToken,
      };
      saveWebSession(sess);
      setSession(sess);
      finishWebLogin(sess);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  };

  const handleSignOut = () => {
    saveWebSession(null);
    setSession(null);
  };

  return (
    <section
      style={{
        minHeight: '100svh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '96px 16px 60px',
      }}
    >
      <div
        style={{
          width: 'min(440px, 95vw)',
          padding: '32px 28px',
          borderRadius: '24px',
          background: isDark ? 'rgba(8, 12, 20, 0.88)' : 'rgba(255, 255, 255, 0.92)',
          backdropFilter: 'blur(24px)',
          border: `1px solid ${isDark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.12)'}`,
          boxShadow: isDark ? '0 24px 80px rgba(0,0,0,0.65)' : '0 24px 60px rgba(15,23,42,0.12)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '22px' }}>
          <img
            src="/sdes-logo.png"
            alt="SDOES Logo"
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              margin: '0 auto 12px',
              display: 'block',
              boxShadow: '0 0 24px rgba(6,182,212,0.35)',
            }}
          />
          <h1
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: '26px',
              fontWeight: 900,
              margin: 0,
              color: isDark ? '#fff' : '#0f172a',
            }}
          >
            <SdesWordmark /> V3
          </h1>
          <p
            style={{
              margin: '6px 0 0',
              fontSize: '13px',
              color: isDark ? '#94a3b8' : '#475569',
            }}
          >
            {hasDesktopRequest
              ? 'Sign in to connect your SDOES V3 desktop app'
              : 'Free Early Access (v1) — Sign in with Google or Email'}
          </p>
        </div>

        {!configured && (
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '9px',
              padding: '10px 12px',
              borderRadius: '11px',
              background: 'rgba(234,179,8,0.12)',
              border: '1px solid rgba(234,179,8,0.38)',
              color: isDark ? '#fde68a' : '#854d0e',
              fontSize: '12px',
              lineHeight: 1.45,
              marginBottom: '16px',
            }}
          >
            <AlertCircle size={15} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>
              Waiting for Supabase keys — add <code>VITE_SUPABASE_URL</code> &amp;{' '}
              <code>VITE_SUPABASE_ANON_KEY</code> (or edit <code>src/lib/supabaseConfig.ts</code>).
            </span>
          </div>
        )}

        {desktopRedirecting ? (
          <div style={{ textAlign: 'center', padding: '18px 8px' }}>
            <CheckCircle2 size={40} color="#22c55e" style={{ margin: '0 auto 10px' }} />
            <div style={{ fontSize: '16px', fontWeight: 800, color: isDark ? '#fff' : '#0f172a' }}>
              Connecting to SDOES V3…
            </div>
            <p style={{ fontSize: '13px', color: isDark ? '#94a3b8' : '#475569', marginTop: '6px' }}>
              Returning your login session to the desktop app. You can close this tab after it opens.
            </p>
          </div>
        ) : session ? (
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                padding: '18px',
                borderRadius: '14px',
                background: 'rgba(34,197,94,0.1)',
                border: '1px solid rgba(34,197,94,0.35)',
                marginBottom: '16px',
              }}
            >
              <CheckCircle2 size={32} color="#22c55e" style={{ margin: '0 auto 8px' }} />
              <div style={{ fontSize: '16px', fontWeight: 800, color: isDark ? '#fff' : '#0f172a' }}>
                {session.displayName}
              </div>
              <div style={{ fontSize: '12.5px', color: '#4ade80', marginTop: '2px' }}>
                {session.email}
              </div>
              <div style={{ fontSize: '11px', color: isDark ? '#94a3b8' : '#64748b', marginTop: '6px' }}>
                Signed in via {session.provider} · Free Early Access (v1)
              </div>
            </div>
            <button
              type="button"
              onClick={handleSignOut}
              style={{
                width: '100%',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '11px',
                borderRadius: '11px',
                border: '1px solid rgba(239,68,68,0.45)',
                background: 'rgba(239,68,68,0.14)',
                color: '#fca5a5',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              <LogOut size={15} /> Sign Out
            </button>
          </div>
        ) : (
          <>
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={busy}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                padding: '12px 16px',
                borderRadius: '12px',
                border: `1px solid ${isDark ? 'rgba(255,255,255,0.18)' : 'rgba(15,23,42,0.18)'}`,
                background: isDark ? '#ffffff' : '#0f172a',
                color: isDark ? '#0f172a' : '#ffffff',
                fontWeight: 700,
                fontSize: '14px',
                cursor: busy ? 'wait' : 'pointer',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Continue with Google
            </button>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                margin: '16px 0',
                fontSize: '11px',
                color: '#64748b',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
              }}
            >
              <span style={{ flex: 1, height: 1, background: 'rgba(148,163,184,0.22)' }} />
              or email
              <span style={{ flex: 1, height: 1, background: 'rgba(148,163,184,0.22)' }} />
            </div>

            <form onSubmit={handleEmailSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {mode === 'signup' && (
                <div style={{ position: 'relative' }}>
                  <User size={15} color="#64748b" style={{ position: 'absolute', left: 12, top: 13 }} />
                  <input
                    type="text"
                    placeholder="Full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '11px 12px 11px 36px',
                      borderRadius: '10px',
                      border: '1px solid rgba(148,163,184,0.28)',
                      background: isDark ? 'rgba(255,255,255,0.04)' : '#fff',
                      color: isDark ? '#fff' : '#0f172a',
                      fontSize: '13.5px',
                      outline: 'none',
                    }}
                  />
                </div>
              )}
              <div style={{ position: 'relative' }}>
                <Mail size={15} color="#64748b" style={{ position: 'absolute', left: 12, top: 13 }} />
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '11px 12px 11px 36px',
                    borderRadius: '10px',
                    border: '1px solid rgba(148,163,184,0.28)',
                    background: isDark ? 'rgba(255,255,255,0.04)' : '#fff',
                    color: isDark ? '#fff' : '#0f172a',
                    fontSize: '13.5px',
                    outline: 'none',
                  }}
                />
              </div>
              <div style={{ position: 'relative' }}>
                <Lock size={15} color="#64748b" style={{ position: 'absolute', left: 12, top: 13 }} />
                <input
                  type="password"
                  required
                  minLength={6}
                  placeholder="Password (min 6 chars)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '11px 12px 11px 36px',
                    borderRadius: '10px',
                    border: '1px solid rgba(148,163,184,0.28)',
                    background: isDark ? 'rgba(255,255,255,0.04)' : '#fff',
                    color: isDark ? '#fff' : '#0f172a',
                    fontSize: '13.5px',
                    outline: 'none',
                  }}
                />
              </div>

              {error && (
                <div style={{ color: '#f87171', fontSize: '12px', fontWeight: 600 }}>{error}</div>
              )}

              <button
                type="submit"
                disabled={busy}
                style={{
                  marginTop: '4px',
                  padding: '12px',
                  borderRadius: '11px',
                  border: 'none',
                  background: 'linear-gradient(135deg, #22c55e, #06b6d4)',
                  color: '#03150e',
                  fontWeight: 800,
                  fontSize: '14px',
                  cursor: busy ? 'wait' : 'pointer',
                }}
              >
                {busy
                  ? 'Please wait…'
                  : mode === 'signup'
                    ? 'Create Free Account'
                    : 'Sign In with Email'}
              </button>
            </form>

            <button
              type="button"
              onClick={() => {
                setMode((m) => (m === 'signin' ? 'signup' : 'signin'));
                setError(null);
              }}
              style={{
                width: '100%',
                marginTop: '12px',
                background: 'none',
                border: 'none',
                color: '#22d3ee',
                fontSize: '12.5px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {mode === 'signin'
                ? 'New here? Create a free account'
                : 'Already have an account? Sign in'}
            </button>
          </>
        )}

        <div style={{ marginTop: '18px', textAlign: 'center' }}>
          <Link
            to="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '12px',
              color: isDark ? '#94a3b8' : '#64748b',
              textDecoration: 'none',
            }}
          >
            <ArrowLeft size={13} /> Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
