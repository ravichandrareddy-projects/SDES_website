import { useEffect, useLayoutEffect, useRef, useState } from 'react';

type Props = {
  /** Name shown in the cut-out tile (e.g. "Instagram"). */
  targetName: string;
  /** Coloured brand mark (svg/png path on this site) rendered inside the tile. */
  iconSrc?: string;
  /** Wide cinematic layout: guardian on one side, target tile / result card on the other. */
  wide?: boolean;
  action?: 'block' | 'warn' | 'close';
  className?: string;
  /** Replay the strike every few seconds while the guardian is on screen. */
  loop?: boolean;
  /** Bump this number to replay the strike on the current target. */
  replayToken?: number;
  /** Fired the moment the scythe connects (tile splits). */
  onHit?: (targetName: string) => void;
};

/** Delay between the scythe connecting and the next automatic strike. */
const LOOP_DELAY = 4200;

let egoLoader: Promise<void> | null = null;

function loadEgoScript(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  // The site always showcases the Reaper (the "Shadow Knight" guardian).
  try {
    window.localStorage.setItem('sdes-ego', 'Reaper');
  } catch {
    /* storage can be blocked; the element defaults to Reaper anyway */
  }
  if (customElements.get('sdes-ego')) return Promise.resolve();
  if (!egoLoader) {
    egoLoader = new Promise<void>((resolve, reject) => {
      const done = () => {
        customElements
          .whenDefined('sdes-ego')
          .then(() => resolve())
          .catch(reject);
      };
      const existing = document.querySelector<HTMLScriptElement>('script[data-ego-guardian]');
      if (existing) {
        done();
        return;
      }
      const script = document.createElement('script');
      script.src = '/ego/ego.js';
      script.async = true;
      script.dataset.egoGuardian = 'true';
      script.onload = done;
      script.onerror = () => {
        egoLoader = null;
        reject(new Error('EGO Guardian failed to load'));
      };
      document.head.appendChild(script);
    });
  }
  return egoLoader;
}

type EgoElement = HTMLElement & { play?: () => void };

const iconCache = new Map<string, Promise<string | null>>();

function loadIconDataUrl(src: string): Promise<string | null> {
  const cached = iconCache.get(src);
  if (cached) return cached;
  const task = fetch(src)
    .then((r) => (r.ok ? r.text() : Promise.reject(new Error('icon'))))
    .then((svg) => `data:image/svg+xml;base64,${window.btoa(unescape(encodeURIComponent(svg)))}`)
    .catch(() => null);
  iconCache.set(src, task);
  return task;
}

export default function EgoGuardian({
  targetName,
  iconSrc,
  wide = false,
  action = 'block',
  className = '',
  loop = false,
  replayToken = 0,
  onHit,
}: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const elRef = useRef<EgoElement | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading');

  const onHitRef = useRef(onHit);
  onHitRef.current = onHit;
  const actionRef = useRef(action);
  actionRef.current = action;
  const iconRef = useRef(iconSrc);
  iconRef.current = iconSrc;
  const loopRef = useRef(loop);
  loopRef.current = loop;

  const inViewRef = useRef(true);
  const replayTimer = useRef<number | null>(null);

  /* Arms the next automatic strike. Called after every hit, after a target change,
     and again when the guardian scrolls back into view. */
  const rearmRef = useRef<() => void>(() => {});

  useLayoutEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const el: EgoElement = document.createElement('sdes-ego');
    if (wide) el.setAttribute('wide', '');
    el.setAttribute('action', actionRef.current);
    el.setAttribute('target-name', targetName);
    host.appendChild(el);
    elRef.current = el;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    const clearReplay = () => {
      if (replayTimer.current) {
        window.clearTimeout(replayTimer.current);
        replayTimer.current = null;
      }
    };

    rearmRef.current = () => {
      clearReplay();
      if (!loopRef.current || prefersReduced.matches) return;
      replayTimer.current = window.setTimeout(() => {
        replayTimer.current = null;
        if (!inViewRef.current || document.hidden) {
          // Try again shortly instead of killing the loop while off screen.
          replayTimer.current = window.setTimeout(() => rearmRef.current(), 2000);
          return;
        }
        elRef.current?.play?.();
      }, LOOP_DELAY);
    };

    /* Ready / failed state (the element exposes data-webgl="ready" | "unavailable"). */
    const stateObserver = new MutationObserver(() => {
      const state = el.dataset.webgl;
      if (state === 'ready' || state === 'unavailable') {
        setStatus('ready');
        stateObserver.disconnect();
      }
    });
    stateObserver.observe(el, { attributes: true, attributeFilter: ['data-webgl'] });
    const initial = el.dataset.webgl;
    if (initial === 'ready' || initial === 'unavailable') {
      setStatus('ready');
      stateObserver.disconnect();
    }

    /* Hit detection: guardian.js adds .guardian-hit to .guardian-scene at the exact blade impact. */
    let wasHit = false;
    const hitObserver = new MutationObserver(() => {
      const hit = Boolean(el.querySelector('.guardian-scene.guardian-hit'));
      if (hit && !wasHit) {
        wasHit = true;
        onHitRef.current?.(el.getAttribute('target-name') || targetName);
        rearmRef.current();
      } else if (!hit && wasHit) {
        // A new strike was started (hit class cleared) — the next hit will be observed again.
        wasHit = false;
      }
    });
    hitObserver.observe(el, { attributes: true, attributeFilter: ['class'], subtree: true });

    /* Only auto-strike while the guardian is actually on screen. */
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        if (visible && !inViewRef.current) rearmRef.current();
        inViewRef.current = visible;
      },
      { threshold: 0.05 },
    );
    io.observe(host);

    loadEgoScript().catch(() => setStatus('failed'));

    return () => {
      stateObserver.disconnect();
      hitObserver.disconnect();
      io.disconnect();
      clearReplay();
      el.remove();
      elRef.current = null;
      rearmRef.current = () => {};
    };
    // `targetName` is intentionally read only for the very first mount; the effect below syncs it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wide]);

  /* Keep the element's target / icon / action in sync. Changing target-name replays the strike. */
  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    let cancelled = false;

    const apply = async () => {
      const icon = iconRef.current ? await loadIconDataUrl(iconRef.current) : null;
      if (cancelled || !elRef.current) return;

      if (icon) el.setAttribute('icon', icon);
      else el.removeAttribute('icon');
      if (el.getAttribute('action') !== actionRef.current) el.setAttribute('action', actionRef.current);

      if (el.getAttribute('target-name') !== targetName) {
        // attributeChangedCallback inside the element replays the strike.
        el.setAttribute('target-name', targetName);
      } else {
        elRef.current.play?.();
      }
      // Restart the auto-strike countdown from this new swing.
      rearmRef.current();
    };

    void apply();
    return () => {
      cancelled = true;
    };
  }, [targetName, iconSrc, action, replayToken]);

  return (
    <div
      ref={hostRef}
      className={`ego-host ${wide ? 'ego-host--wide' : ''} ${className}`.trim()}
      data-ego-status={status}
    >
      {status === 'loading' && (
        <div className="ego-host__loading" aria-hidden="true">
          <span className="ego-host__pulse" />
          Summoning EGO…
        </div>
      )}
      {status === 'failed' && (
        <div className="ego-host__loading" role="status">
          EGO Guardian needs WebGL to appear on this device.
        </div>
      )}
    </div>
  );
}
