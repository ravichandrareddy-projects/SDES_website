import { useEffect, useRef } from 'react';

/**
 * SDOES global backdrop:
 *  - deep-space base + drifting aurora
 *  - precision grid with intersection dots
 *  - time-based falling binary zeros (matrix rain) + stars
 *  - live neural-network mesh with travelling pulses
 */
export default function GlobalBackground() {
  const matrixRef = useRef<HTMLCanvasElement>(null);
  const neuralRef = useRef<HTMLCanvasElement>(null);

  /* ── Falling zeros + stars ─────────────────────────────────────────── */
  useEffect(() => {
    const canvas = matrixRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let drops: {
      x: number;
      y: number;
      speed: number;
      opacity: number;
      length: number;
      chars: string[];
    }[] = [];
    let stars: {
      x: number;
      y: number;
      r: number;
      opacity: number;
      pulse: number;
      speed: number;
      glow: boolean;
    }[] = [];

    const FONT_SIZE = 14;
    const GLYPHS = '01001011010010001101001010010110';

    const initMatrix = () => {
      const cols = Math.ceil(canvas.width / FONT_SIZE);
      drops = Array.from({ length: cols }, (_, i) => ({
        x: i * FONT_SIZE,
        y: -(Math.random() * canvas.height * 1.6),
        speed: 34 + Math.random() * 68,
        opacity: 0.1 + Math.random() * 0.34,
        length: Math.floor(Math.random() * 14) + 7,
        chars: Array.from({ length: 24 }, () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]),
      }));
    };

    const initStars = () => {
      stars = Array.from({ length: 120 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.4 + 0.3,
        opacity: Math.random() * 0.6 + 0.2,
        pulse: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.008 + 0.002,
        glow: Math.random() > 0.68,
      }));
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initMatrix();
      initStars();
    };

    resize();
    window.addEventListener('resize', resize);

    let last = performance.now();
    let lastScroll = window.scrollY;
    let scrollBoost = 0;

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      // The binary rain accelerates while the page is scrolling, then settles back down.
      const scrollY = window.scrollY;
      const scrollDelta = Math.abs(scrollY - lastScroll);
      lastScroll = scrollY;
      scrollBoost = Math.max(scrollBoost * 0.9, Math.min(1, scrollDelta / 24));

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // stars
      for (const s of stars) {
        s.pulse += s.speed;
        const alpha = s.opacity * (0.55 + 0.45 * Math.sin(s.pulse));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(185, 225, 255, ${alpha})`;
        ctx.fill();
        if (s.glow) {
          const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 5);
          g.addColorStop(0, `rgba(0, 225, 255, ${alpha * 0.32})`);
          g.addColorStop(1, 'rgba(0, 225, 255, 0)');
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * 5, 0, Math.PI * 2);
          ctx.fillStyle = g;
          ctx.fill();
        }
      }

      // matrix rain (time-based, smooth on any refresh rate)
      ctx.font = `${FONT_SIZE}px 'JetBrains Mono', 'Courier New', monospace`;
      ctx.textAlign = 'center';

      for (const drop of drops) {
        drop.y += drop.speed * dt * (1 + scrollBoost * 2.8);
        for (let t = 0; t < drop.length; t++) {
          const trailY = drop.y - t * FONT_SIZE;
          if (trailY < -FONT_SIZE || trailY > canvas.height + FONT_SIZE) continue;
          const fade = 1 - t / drop.length;
          const isHead = t === 0;
          const alpha = isHead ? drop.opacity : drop.opacity * fade * 0.7;
          if (alpha < 0.012) continue;
          ctx.fillStyle = isHead
            ? `rgba(170, 255, 205, ${alpha})`
            : `rgba(40, 210, 110, ${alpha})`;
          const idx = Math.abs((Math.floor(drop.y / FONT_SIZE) - t) % drop.chars.length);
          ctx.fillText(drop.chars[idx], drop.x + FONT_SIZE / 2, trailY);
        }
        if (drop.y - drop.length * FONT_SIZE > canvas.height) {
          drop.y = -(Math.random() * 240);
          drop.speed = 34 + Math.random() * 68;
          drop.opacity = 0.1 + Math.random() * 0.34;
          drop.length = Math.floor(Math.random() * 14) + 7;
          drop.chars = Array.from(
            { length: 24 },
            () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
          );
        }
      }
      ctx.textAlign = 'left';

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  /* ── Neural network mesh ───────────────────────────────────────────── */
  useEffect(() => {
    const canvas = neuralRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      hue: number;
    }[] = [];

    const MAX_DIST = 205;
    const MAX_DIST_SQ = MAX_DIST * MAX_DIST;
    const PALETTE = ['0, 229, 255', '139, 92, 246', '255, 45, 85', '43, 255, 136', '168, 85, 247'];

    const init = () => {
      const count = Math.max(40, Math.min(84, Math.floor((canvas.width * canvas.height) / 23000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.36,
        vy: (Math.random() - 0.5) * 0.36,
        r: Math.random() * 2.1 + 1.5,
        hue: Math.floor(Math.random() * PALETTE.length),
      }));
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };

    resize();
    window.addEventListener('resize', resize);

    let last = performance.now();
    let elapsed = 0;

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      elapsed += dt;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of particles) {
        p.x += p.vx * dt * 60;
        p.y += p.vy * dt * 60;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        p.x = Math.max(0, Math.min(canvas.width, p.x));
        p.y = Math.max(0, Math.min(canvas.height, p.y));
      }

      // connections + travelling pulses
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 > MAX_DIST_SQ) continue;

          const d = Math.sqrt(d2);
          const strength = 1 - d / MAX_DIST;
          const rgb = PALETTE[(i + j) % PALETTE.length];

          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(${rgb}, ${(strength * 0.48).toFixed(3)})`;
          ctx.lineWidth = 1.6 + strength * 0.9;
          ctx.stroke();

          // energy pulse travelling along a subset of synapses
          if ((i * 3 + j) % 4 === 0) {
            const speed = 0.24 + (((i * 31 + j * 17) % 11) / 11) * 0.45;
            const t = (elapsed * speed + ((i * 13 + j * 7) % 97) / 97) % 1;
            const px = a.x + (b.x - a.x) * t;
            const py = a.y + (b.y - a.y) * t;
            ctx.beginPath();
            ctx.arc(px, py, 2.3, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${rgb}, ${(0.78 * strength + 0.22).toFixed(3)})`;
            ctx.fill();
          }
        }
      }

      // nodes (aurora cyan, violet, red, emerald)
      for (const p of particles) {
        const rgb = PALETTE[p.hue];
        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 7);
        glow.addColorStop(0, `rgba(${rgb}, 0.72)`);
        glow.addColorStop(0.45, `rgba(${rgb}, 0.22)`);
        glow.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 7, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, 0.96)`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 0.4, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="sdoes-bg" aria-hidden="true">
      <div className="sdoes-bg__aurora">
        <span className="sdoes-bg__blob sdoes-bg__blob--cyan" />
        <span className="sdoes-bg__blob sdoes-bg__blob--violet" />
        <span className="sdoes-bg__blob sdoes-bg__blob--pink" />
      </div>
      <div className="sdoes-bg__grid" />
      <canvas ref={matrixRef} className="sdoes-bg__canvas sdoes-bg__canvas--matrix" />
      <canvas ref={neuralRef} className="sdoes-bg__canvas sdoes-bg__canvas--neural" />
      <div className="sdoes-bg__vignette" />
    </div>
  );
}
