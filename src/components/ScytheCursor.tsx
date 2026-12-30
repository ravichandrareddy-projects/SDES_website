import { useEffect, useRef, useState } from 'react';

/**
 * Custom pointer: a glowing scythe that follows the mouse (desktop / fine pointers only).
 * Hovering interactive elements lights it up; pressing the mouse swings it in a slash.
 */
export default function ScytheCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const el = ref.current;
    if (!el) return;
    const root = document.documentElement;
    root.classList.add('has-scythe-cursor');

    let x = -100;
    let y = -100;
    let targetX = -100;
    let targetY = -100;
    let raf = 0;
    let downTimer = 0;
    let visible = false;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        x = targetX;
        y = targetY;
        el.classList.add('is-visible');
      }
      const node = e.target instanceof Element ? e.target : null;
      const text = node?.closest('input, textarea, select, [contenteditable="true"]');
      const interactive = node?.closest(
        'a, button, [role="button"], summary, label, .cut-tile, .app-tile, .letter-rail__item, .story__letter, .ego-stage',
      );
      el.classList.toggle('is-text', Boolean(text));
      el.classList.toggle('is-active', Boolean(interactive) && !text);
    };

    const onDown = () => {
      el.classList.remove('is-down');
      // restart the slash animation
      void el.offsetWidth;
      el.classList.add('is-down');
      window.clearTimeout(downTimer);
      downTimer = window.setTimeout(() => el.classList.remove('is-down'), 520);
    };

    const onLeave = () => {
      visible = false;
      el.classList.remove('is-visible');
    };

    const tick = () => {
      x += (targetX - x) * 0.42;
      y += (targetY - y) * 0.42;
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      document.removeEventListener('mouseleave', onLeave);
      window.cancelAnimationFrame(raf);
      window.clearTimeout(downTimer);
      root.classList.remove('has-scythe-cursor');
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={ref} className="scythe-cursor" aria-hidden="true">
      <span className="scythe-cursor__spark" />
      <span className="scythe-cursor__glyph">
        <svg viewBox="0 0 64 64" width="56" height="56" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="sc-blade" x1="10" y1="6" x2="46" y2="26" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.45" stopColor="#a8f8ff" />
              <stop offset="1" stopColor="#00cdf2" />
            </linearGradient>
            <linearGradient id="sc-shaft" x1="14" y1="56" x2="46" y2="18" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#8fa4bf" />
              <stop offset="1" stopColor="#f2f8ff" />
            </linearGradient>
            <filter id="sc-glow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="1.6" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* shadow */}
          <path d="M15 57 L45 17" stroke="#02060c" strokeWidth="7.5" strokeLinecap="round" opacity="0.55" />
          {/* handle */}
          <path d="M15 57 L45 17" stroke="url(#sc-shaft)" strokeWidth="3.6" strokeLinecap="round" />
          {/* grip wraps */}
          <path
            d="M19 51.5 l4.2 3.2 M23.2 46 l4.2 3.2 M27.4 40.4 l4.2 3.2"
            stroke="#00e5ff"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.9"
          />
          {/* counter spike */}
          <path d="M45 17.5 L52.5 11.5" stroke="#f2f8ff" strokeWidth="3.2" strokeLinecap="round" />
          {/* crescent blade */}
          <path
            d="M45.5 18.5 C 39 6.5, 21 2.5, 5.5 11.5 C 19.5 10.5, 32 15.2, 42.5 24.2 Z"
            fill="url(#sc-blade)"
            stroke="#02131d"
            strokeWidth="1.3"
            strokeLinejoin="round"
            filter="url(#sc-glow)"
          />
          {/* honed edge */}
          <path
            d="M43.6 19.6 C 36.8 9.4, 22 6.2, 9.4 10.6"
            stroke="#ffffff"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.95"
          />
          {/* rivet */}
          <circle cx="43.6" cy="20.2" r="2.1" fill="#0b1724" stroke="#a8f8ff" strokeWidth="1.1" />
        </svg>
      </span>
    </div>
  );
}
