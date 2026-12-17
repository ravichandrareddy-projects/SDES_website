import React, { useEffect, useRef } from 'react';

interface ParticleCanvasProps {
  mode?: 'drift' | 'converge' | 'explode';
  particleCount?: number;
  color?: string;
  connections?: boolean;
}

export default function ParticleCanvas({
  mode = 'drift',
  particleCount = 100,
  color = 'rgba(255,255,255,0.8)',
  connections = false,
}: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let particles: Particle[] = [];

    const resize = () => {
      if (canvas.parentElement) {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.parentElement.clientHeight;
      }
    };

    window.addEventListener('resize', resize);
    resize();

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      rx: number;
      ry: number;
      phaseX: number;
      phaseY: number;
      driftSpeedX: number;
      driftSpeedY: number;
      driftAmp: number;
      radius: number;
      canvas: HTMLCanvasElement;

      constructor(canvasEl: HTMLCanvasElement) {
        this.canvas = canvasEl;
        this.rx = Math.random();
        this.ry = Math.random();
        this.x = this.rx * this.canvas.width;
        this.y = this.ry * this.canvas.height;
        this.phaseX = Math.random() * Math.PI * 2;
        this.phaseY = Math.random() * Math.PI * 2;
        this.driftSpeedX = 0.35 + Math.random() * 0.45;
        this.driftSpeedY = 0.35 + Math.random() * 0.45;
        this.driftAmp = 14 + Math.random() * 22;

        if (mode === 'explode') {
          this.x = this.canvas.width / 2;
          this.y = this.canvas.height / 2;
          const angle = Math.random() * Math.PI * 2;
          const speed = Math.random() * 5 + 2;
          this.vx = Math.cos(angle) * speed;
          this.vy = Math.sin(angle) * speed;
        } else {
          this.vx = (Math.random() - 0.5) * 0.9;
          this.vy = (Math.random() - 0.5) * 0.9;
        }

        this.radius = Math.random() * 2 + 1;
      }

      update(elapsedSec: number, breathScale: number, dtScale: number) {
        if (mode === 'converge') {
          const w = this.canvas.width;
          const h = this.canvas.height;
          const centerX = w / 2;
          const centerY = h / 2;

          // Original full-viewport home coordinate + gentle organic drift
          const homeX = this.rx * w + Math.sin(elapsedSec * this.driftSpeedX + this.phaseX) * this.driftAmp;
          const homeY = this.ry * h + Math.cos(elapsedSec * this.driftSpeedY + this.phaseY) * this.driftAmp;

          // Breathe smoothly between compressed core and full original spread
          const targetX = centerX + (homeX - centerX) * breathScale;
          const targetY = centerY + (homeY - centerY) * breathScale;

          const follow = 1 - Math.exp(-3.4 * (dtScale / 60));
          this.x += (targetX - this.x) * follow;
          this.y += (targetY - this.y) * follow;
          return;
        }

        this.x += this.vx * dtScale;
        this.y += this.vy * dtScale;

        if (mode !== 'explode') {
          if (this.x < 0 || this.x > this.canvas.width) this.vx *= -1;
          if (this.y < 0 || this.y > this.canvas.height) this.vy *= -1;
        }
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      }
    }

    const init = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle(canvas));
      }
    };

    const startTime = performance.now();
    let lastTime = startTime;
    const CYCLE_SECONDS = 12; // 6s smooth compress -> 6s smooth expand back to full size
    const MIN_SCALE = 0.22;
    const MAX_DIST = 115;
    const MAX_DIST_SQ = MAX_DIST * MAX_DIST;

    const animate = (now: number) => {
      if (!ctx) return;
      const dtMs = Math.min(50, now - lastTime);
      lastTime = now;
      const dtScale = dtMs / 16.6667;
      const elapsedSec = (now - startTime) / 1000;

      // Starts at 1.0 (full size), compresses cleanly to MIN_SCALE, then expands back to 1.0 forever
      const wave = (Math.cos((elapsedSec * Math.PI * 2) / CYCLE_SECONDS) + 1) / 2;
      const breathScale = MIN_SCALE + (1 - MIN_SCALE) * wave;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.update(elapsedSec, breathScale, dtScale);
        p.draw();
      }

      if (connections) {
        ctx.strokeStyle = color;
        ctx.lineWidth = 0.7;
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dx = p.x - p2.x;
            const dy = p.y - p2.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < MAX_DIST_SQ) {
              const dist = Math.sqrt(distSq);
              ctx.globalAlpha = (1 - dist / MAX_DIST) * 0.9;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          }
        }
        ctx.globalAlpha = 1;
      }

      animationId = requestAnimationFrame(animate);
    };

    init();
    animationId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, [mode, particleCount, color, connections]);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />;
}
