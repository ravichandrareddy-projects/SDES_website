import { useEffect, useRef } from 'react';

const SLASHABLE_SELECTOR =
  '.dream__card, .dream__quote, .feature, .dl-card, .faq__item, .stat, .visual-card';

const MIN_DRAG_PX = 42;
const REASSEMBLE_AFTER_MS = 4200; // resets on every cut; rearranges ~4.2–4.8s after last slash
const REASSEMBLE_MS = 560;
const MAX_SHARDS_PER_CARD = 12;

interface Pt {
  x: number;
  y: number;
  t: number;
}

interface Pt2 {
  x: number;
  y: number;
}

interface Shard {
  poly: Pt2[]; // in card-local viewport px (0..rectW, 0..rectH)
  el: HTMLDivElement;
  tx: number;
  ty: number;
  rot: number;
}

interface CardState {
  card: HTMLElement;
  container: HTMLDivElement;
  baseClone: HTMLElement;
  shards: Shard[];
  rectW: number;
  rectH: number;
  rectLeft: number;
  rectTop: number;
  siteZoom: number;
  startScrollX: number;
  startScrollY: number;
  prevVisibility: string;
  timer: number | null;
  reassembleTimer: number | null;
  syncScroll: () => void;
}

/**
 * Clips ANY convex polygon by a half-plane defined by directed line A -> B.
 * side = +1 keeps left side (cross >= 0), side = -1 keeps right side (cross <= 0).
 */
function clipPolyByLine(poly: Pt2[], a: Pt2, b: Pt2, side: 1 | -1): Pt2[] {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const evalSide = (p: Pt2) => side * (dx * (p.y - a.y) - dy * (p.x - a.x));

  const out: Pt2[] = [];
  for (let i = 0; i < poly.length; i++) {
    const cur = poly[i];
    const nxt = poly[(i + 1) % poly.length];
    const vc = evalSide(cur);
    const vn = evalSide(nxt);
    if (vc >= 0) out.push(cur);
    if ((vc >= 0 && vn < 0) || (vc < 0 && vn >= 0)) {
      const denom = vc - vn;
      if (Math.abs(denom) > 1e-6) {
        const t = vc / denom;
        out.push({ x: cur.x + t * (nxt.x - cur.x), y: cur.y + t * (nxt.y - cur.y) });
      }
    }
  }
  return out;
}

function polyArea(poly: Pt2[]): number {
  let sum = 0;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    sum += a.x * b.y - b.x * a.y;
  }
  return Math.abs(sum) * 0.5;
}

function polyCentroid(poly: Pt2[]): Pt2 {
  let cx = 0;
  let cy = 0;
  for (const p of poly) {
    cx += p.x;
    cy += p.y;
  }
  const n = poly.length || 1;
  return { x: cx / n, y: cy / n };
}

function toClipPolygon(pts: Pt2[], w: number, h: number): string {
  const coords = pts.map(
    (p) => `${((p.x / w) * 100).toFixed(2)}% ${((p.y / h) * 100).toFixed(2)}%`,
  );
  return `polygon(${coords.join(', ')})`;
}

function segmentIntersectsRect(p1: Pt2, p2: Pt2, r: DOMRect): boolean {
  let t0 = 0;
  let t1 = 1;
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const checks: [number, number][] = [
    [-dx, p1.x - r.left],
    [dx, r.right - p1.x],
    [-dy, p1.y - r.top],
    [dy, r.bottom - p1.y],
  ];
  for (const [p, q] of checks) {
    if (Math.abs(p) < 1e-6) {
      if (q < 0) return false;
    } else {
      const t = q / p;
      if (p < 0) {
        if (t > t1) return false;
        if (t > t0) t0 = t;
      } else {
        if (t < t0) return false;
        if (t < t1) t1 = t;
      }
    }
  }
  return t0 <= t1;
}

function lineEntryExitInRect(p1: Pt2, p2: Pt2, r: { left: number; top: number; right: number; bottom: number; width: number; height: number }): [Pt2, Pt2] | null {
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const hits: Pt2[] = [];
  const pushIfValid = (x: number, y: number) => {
    if (x >= r.left - 1 && x <= r.right + 1 && y >= r.top - 1 && y <= r.bottom + 1) {
      const lx = Math.max(0, Math.min(r.width, x - r.left));
      const ly = Math.max(0, Math.min(r.height, y - r.top));
      if (!hits.some((h) => Math.hypot(h.x - lx, h.y - ly) < 2)) {
        hits.push({ x: lx, y: ly });
      }
    }
  };
  if (Math.abs(dx) > 1e-5) {
    pushIfValid(r.left, p1.y + ((r.left - p1.x) / dx) * dy);
    pushIfValid(r.right, p1.y + ((r.right - p1.x) / dx) * dy);
  }
  if (Math.abs(dy) > 1e-5) {
    pushIfValid(p1.x + ((r.top - p1.y) / dy) * dx, r.top);
    pushIfValid(p1.x + ((r.bottom - p1.y) / dy) * dx, r.bottom);
  }
  if (hits.length < 2) return null;
  return [hits[0], hits[1]];
}

export default function GlassSlasher() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const states = new Map<HTMLElement, CardState>();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    let dragging = false;
    let points: Pt[] = [];
    let raf = 0;

    const drawTrail = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      const now = performance.now();
      points = points.filter((p) => now - p.t < 240);
      if (points.length >= 2) {
        for (let i = 1; i < points.length; i++) {
          const p0 = points[i - 1];
          const p1 = points[i];
          const age = 1 - (now - p1.t) / 240;
          if (age <= 0) continue;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = `rgba(0, 229, 255, ${(age * 0.72).toFixed(3)})`;
          ctx.lineWidth = Math.max(1.5, age * 9);
          ctx.lineCap = 'round';
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = `rgba(240, 255, 255, ${(age * 0.96).toFixed(3)})`;
          ctx.lineWidth = Math.max(1, age * 3);
          ctx.lineCap = 'round';
          ctx.stroke();
        }
        raf = requestAnimationFrame(drawTrail);
      } else {
        raf = 0;
      }
    };

    const kickTrail = () => {
      if (!raf) raf = requestAnimationFrame(drawTrail);
    };

    const createShardElement = (state: CardState, poly: Pt2[], tx: number, ty: number, rot: number) => {
      const clipStr = toClipPolygon(poly, state.rectW, state.rectH);
      const el = document.createElement('div');
      el.style.cssText = `
        position: absolute;
        inset: 0;
        overflow: hidden;
        clip-path: ${clipStr};
        -webkit-clip-path: ${clipStr};
        transform: translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg);
        transition: transform 0.36s cubic-bezier(0.16, 1, 0.3, 1);
        will-change: transform;
      `;
      const clone = state.baseClone.cloneNode(true) as HTMLElement;
      el.appendChild(clone);
      return el;
    };

    const makeCleanBaseClone = (card: HTMLElement): HTMLElement => {
      const clone = card.cloneNode(true) as HTMLElement;
      clone.removeAttribute('id');
      clone.style.visibility = 'visible';
      clone.style.opacity = '1';
      clone.style.margin = '0';
      clone.style.width = '100%';
      clone.style.height = '100%';
      clone.style.boxSizing = 'border-box';
      clone.style.transform = 'none';
      clone.style.transition = 'none';
      clone.style.pointerEvents = 'none';
      clone.querySelectorAll<HTMLElement>('[style]').forEach((child) => {
        child.style.opacity = '1';
        child.style.filter = 'none';
      });
      return clone;
    };

    const cleanupState = (state: CardState) => {
      if (state.timer !== null) window.clearTimeout(state.timer);
      if (state.reassembleTimer !== null) window.clearTimeout(state.reassembleTimer);
      window.removeEventListener('scroll', state.syncScroll);
      state.container.remove();
      state.card.style.visibility = state.prevVisibility;
      states.delete(state.card);
    };

    const scheduleReassemble = (state: CardState) => {
      if (state.timer !== null) window.clearTimeout(state.timer);
      if (state.reassembleTimer !== null) window.clearTimeout(state.reassembleTimer);

      state.timer = window.setTimeout(() => {
        state.timer = null;
        for (const s of state.shards) {
          s.el.style.transition = `transform ${REASSEMBLE_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`;
          s.el.style.transform = 'translate3d(0px, 0px, 0) rotate(0deg)';
        }
        state.reassembleTimer = window.setTimeout(() => {
          cleanupState(state);
        }, REASSEMBLE_MS + 40);
      }, REASSEMBLE_AFTER_MS);
    };

    const addSeamFlash = (state: CardState, p1: Pt2, p2: Pt2) => {
      const curLeft = state.rectLeft - (window.scrollX - state.startScrollX);
      const curTop = state.rectTop - (window.scrollY - state.startScrollY);
      const ee = lineEntryExitInRect(p1, p2, {
        left: curLeft,
        top: curTop,
        right: curLeft + state.rectW,
        bottom: curTop + state.rectH,
        width: state.rectW,
        height: state.rectH,
      });
      if (!ee) return;
      const [e1, e2] = ee;
      const seamLen = Math.hypot(e2.x - e1.x, e2.y - e1.y) / state.siteZoom;
      const angle = (Math.atan2(e2.y - e1.y, e2.x - e1.x) * 180) / Math.PI;
      const seam = document.createElement('div');
      seam.style.cssText = `
        position: absolute;
        left: ${(e1.x / state.siteZoom).toFixed(2)}px;
        top: ${(e1.y / state.siteZoom - 1.5).toFixed(2)}px;
        width: ${seamLen.toFixed(2)}px;
        height: 3px;
        border-radius: 999px;
        transform-origin: 0 50%;
        transform: rotate(${angle}deg);
        background: linear-gradient(90deg, rgba(0,229,255,0) 0%, #ffffff 35%, #00e5ff 70%, rgba(43,255,136,0) 100%);
        box-shadow: 0 0 14px rgba(0,229,255,0.95), 0 0 5px #fff;
        opacity: 1;
        transition: opacity 0.45s ease;
        z-index: 4;
      `;
      state.container.appendChild(seam);
      window.setTimeout(() => {
        seam.style.opacity = '0';
        window.setTimeout(() => seam.remove(), 480);
      }, 130);
    };

    const sliceCard = (card: HTMLElement, p1: Pt2, p2: Pt2) => {
      if (card.closest('[data-slash-overlay]')) return;
      if (card.querySelector('canvas')) return; // skip live WebGL cards

      let state = states.get(card);
      if (!state) {
        const rect = card.getBoundingClientRect();
        if (rect.width < 40 || rect.height < 40) return;

        const siteEl = document.querySelector<HTMLElement>('.site');
        const siteZoom = siteEl ? parseFloat(getComputedStyle(siteEl).zoom || '1') || 1 : 1;

        const container = document.createElement('div');
        container.dataset.slashOverlay = 'true';
        container.style.cssText = `
          position: fixed;
          left: ${(rect.left / siteZoom).toFixed(2)}px;
          top: ${(rect.top / siteZoom).toFixed(2)}px;
          width: ${(rect.width / siteZoom).toFixed(2)}px;
          height: ${(rect.height / siteZoom).toFixed(2)}px;
          zoom: ${siteZoom};
          pointer-events: none;
          z-index: 9990;
        `;

        const startScrollX = window.scrollX;
        const startScrollY = window.scrollY;
        const prevVisibility = card.style.visibility;
        card.style.visibility = 'hidden';

        const baseClone = makeCleanBaseClone(card);
        const initialPoly: Pt2[] = [
          { x: 0, y: 0 },
          { x: rect.width, y: 0 },
          { x: rect.width, y: rect.height },
          { x: 0, y: rect.height },
        ];

        const syncScroll = () => {
          container.style.left = `${((rect.left - (window.scrollX - startScrollX)) / siteZoom).toFixed(2)}px`;
          container.style.top = `${((rect.top - (window.scrollY - startScrollY)) / siteZoom).toFixed(2)}px`;
        };
        window.addEventListener('scroll', syncScroll, { passive: true });
        document.body.appendChild(container);

        state = {
          card,
          container,
          baseClone,
          shards: [],
          rectW: rect.width,
          rectH: rect.height,
          rectLeft: rect.left,
          rectTop: rect.top,
          siteZoom,
          startScrollX,
          startScrollY,
          prevVisibility,
          timer: null,
          reassembleTimer: null,
          syncScroll,
        };

        const firstEl = createShardElement(state, initialPoly, 0, 0, 0);
        container.appendChild(firstEl);
        state.shards.push({ poly: initialPoly, el: firstEl, tx: 0, ty: 0, rot: 0 });
        states.set(card, state);
      }

      // Compute cut line in card-local viewport px (accounting for scroll since first cut)
      const curLeft = state.rectLeft - (window.scrollX - state.startScrollX);
      const curTop = state.rectTop - (window.scrollY - state.startScrollY);
      const localA: Pt2 = { x: p1.x - curLeft, y: p1.y - curTop };
      const localB: Pt2 = { x: p2.x - curLeft, y: p2.y - curTop };

      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;
      const pushDist = Math.min(20, Math.max(11, Math.min(state.rectW, state.rectH) * 0.065)) / state.siteZoom;

      const minArea = Math.max(240, state.rectW * state.rectH * 0.012);
      const nextShards: Shard[] = [];
      let didCut = false;

      for (const shard of state.shards) {
        if (nextShards.length >= MAX_SHARDS_PER_CARD) {
          nextShards.push(shard);
          continue;
        }
        const polyA = clipPolyByLine(shard.poly, localA, localB, 1);
        const polyB = clipPolyByLine(shard.poly, localA, localB, -1);

        if (
          polyA.length >= 3 &&
          polyB.length >= 3 &&
          polyArea(polyA) > minArea &&
          polyArea(polyB) > minArea
        ) {
          didCut = true;
          shard.el.remove();

          const elA = createShardElement(state, polyA, shard.tx, shard.ty, shard.rot);
          const elB = createShardElement(state, polyB, shard.tx, shard.ty, shard.rot);
          state.container.appendChild(elA);
          state.container.appendChild(elB);

          const cA = polyCentroid(polyA);
          const cB = polyCentroid(polyB);
          const cardCx = state.rectW * 0.5;
          const cardCy = state.rectH * 0.5;

          const newA: Shard = {
            poly: polyA,
            el: elA,
            tx: shard.tx + nx * pushDist,
            ty: shard.ty + ny * pushDist,
            rot: Math.max(-9, Math.min(9, shard.rot + ((cA.x - cardCx) >= 0 ? 1.4 : -1.4))),
          };
          const newB: Shard = {
            poly: polyB,
            el: elB,
            tx: shard.tx - nx * pushDist,
            ty: shard.ty - ny * pushDist,
            rot: Math.max(-9, Math.min(9, shard.rot + ((cB.y - cardCy) >= 0 ? -1.4 : 1.4))),
          };

          nextShards.push(newA, newB);

          requestAnimationFrame(() => {
            elA.style.transform = `translate3d(${newA.tx.toFixed(1)}px, ${newA.ty.toFixed(1)}px, 0) rotate(${newA.rot.toFixed(2)}deg)`;
            elB.style.transform = `translate3d(${newB.tx.toFixed(1)}px, ${newB.ty.toFixed(1)}px, 0) rotate(${newB.rot.toFixed(2)}deg)`;
          });
        } else {
          nextShards.push(shard);
        }
      }

      if (!didCut) {
        if (state.shards.length === 1 && state.shards[0].tx === 0 && state.shards[0].ty === 0) {
          cleanupState(state);
        }
        return;
      }

      state.shards = nextShards;
      addSeamFlash(state, p1, p2);
      scheduleReassemble(state);
    };

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 || e.pointerType === 'touch') return;
      const el = e.target instanceof Element ? e.target : null;
      if (el?.closest('input, textarea, select, [contenteditable="true"]')) return;
      dragging = true;
      points = [{ x: e.clientX, y: e.clientY, t: performance.now() }];
    };

    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      points.push({ x: e.clientX, y: e.clientY, t: performance.now() });
      kickTrail();
    };

    const onUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      const end = { x: e.clientX, y: e.clientY, t: performance.now() };
      points.push(end);
      kickTrail();

      if (points.length < 2) return;
      const start = points[0];
      const dist = Math.hypot(end.x - start.x, end.y - start.y);
      if (dist < MIN_DRAG_PX) return;

      const root = document.querySelector('.site') ?? document;
      const candidates = Array.from(root.querySelectorAll<HTMLElement>(SLASHABLE_SELECTOR));
      for (const card of candidates) {
        if (card.closest('[data-slash-overlay]')) continue;
        const r = card.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight || r.right < 0 || r.left > window.innerWidth) {
          continue;
        }
        if (segmentIntersectsRect(start, end, r)) {
          sliceCard(card, start, end);
        }
      }
    };

    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('pointercancel', onUp, { passive: true });

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      if (raf) cancelAnimationFrame(raf);
      Array.from(states.values()).forEach(cleanupState);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 9998,
      }}
    />
  );
}
