/**
 * SDOES V3 — Single Supabase Configuration (Website)
 *
 * Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in Vercel Environment Variables
 * OR paste your keys directly below (both are safe public anon/client keys).
 */
export const SUPABASE_URL: string =
  (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() || '';

export const SUPABASE_ANON_KEY: string =
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim() || '';

export function isSupabaseConfigured(): boolean {
  return Boolean(
    SUPABASE_URL.startsWith('https://') &&
      SUPABASE_ANON_KEY.length > 20,
  );
}

export interface WebAuthSession {
  uid: string;
  email: string;
  displayName: string;
  provider: string;
  accessToken: string;
  refreshToken: string;
}

const STORAGE_KEY = 'sdes_web_supabase_session_v1';

export function loadWebSession(): WebAuthSession | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as WebAuthSession;
    return parsed?.accessToken && parsed?.email ? parsed : null;
  } catch {
    return null;
  }
}

export function saveWebSession(session: WebAuthSession | null): void {
  try {
    if (!session) window.localStorage.removeItem(STORAGE_KEY);
    else window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    window.dispatchEvent(new Event('sdes-web-auth-changed'));
  } catch {
    // ignore storage failures
  }
}
