import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

export interface GlitterHandle {
  /** Spawn 20–30 rising sparkles from the book when the lamp switches on */
  spawnLampSparkles: (originXRatio?: number, originYRatio?: number) => void;
  /** Spawn 40–60 directional glitter particles from the turning page edge */
  spawnPageTurn: (direction: 'forward' | 'back') => void;
  /** Spawn glitter particles bursting upward from a point (default 48, pass 24 for gentle bursts) */
  spawnBurstAt: (clientX: number, clientY: number, countOverride?: number) => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
  color: string;
  gravity: number;
  rotation: number;
  spin: number;
  shape: 'star' | 'circle';
  drag: number;
}

const COLORS = ['#ffd98a', '#ffb3d9', '#fff3c4', '#ffe0ef'];

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rotation: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.beginPath();
  for (let i = 0; i < 4; i++) {
    const outerAngle = (i * Math.PI) / 2;
    const innerAngle = outerAngle + Math.PI / 4;
    const ox = Math.cos(outerAngle) * r;
    const oy = Math.sin(outerAngle) * r;
    const ix = Math.cos(innerAngle) * r * 0.34;
    const iy = Math.sin(innerAngle) * r * 0.34;
    if (i === 0) ctx.moveTo(ox, oy);
    else ctx.lineTo(ox, oy);
    ctx.lineTo(ix, iy);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export const GlitterCanvas = forwardRef<GlitterHandle, { reducedMotion: boolean }>(
  function GlitterCanvas({ reducedMotion }, ref) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const particlesRef = useRef<Particle[]>([]);
    const rafRef = useRef<number | null>(null);
    const lastTimeRef = useRef<number>(0);

    const startLoop = () => {
      if (rafRef.current !== null) return;
      lastTimeRef.current = performance.now();

      const tick = (now: number) => {
        const canvas = canvasRef.current;
        if (!canvas) {
          rafRef.current = null;
          return;
        }
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          rafRef.current = null;
          return;
        }

        const dt = Math.min((now - lastTimeRef.current) / 1000, 0.05);
        lastTimeRef.current = now;

        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        ctx.clearRect(0, 0, w, h);

        const next: Particle[] = [];
        for (const p of particlesRef.current) {
          p.life += dt;
          if (p.life >= p.maxLife) continue;

          p.vx *= Math.pow(p.drag, dt * 60);
          p.vy = p.vy * Math.pow(p.drag, dt * 60) + p.gravity * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.rotation += p.spin * dt;

          const progress = p.life / p.maxLife;
          // Gentle twinkle near end of life
          const twinkle = 0.8 + 0.2 * Math.sin(p.life * 18 + p.rotation);
          p.alpha = (1 - progress * progress) * twinkle;

          ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha));
          ctx.fillStyle = p.color;
          if (p.shape === 'star') {
            drawFourPointStar(ctx, p.x, p.y, p.size, p.rotation);
          } else {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 0.55, 0, Math.PI * 2);
            ctx.fill();
          }
          next.push(p);
        }

        ctx.globalAlpha = 1;
        particlesRef.current = next;

        if (next.length > 0) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          rafRef.current = null;
        }
      };

      rafRef.current = requestAnimationFrame(tick);
    };

    useEffect(() => {
      const resize = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = window.innerWidth;
        const h = window.innerHeight;
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
      };

      resize();
      window.addEventListener('resize', resize);
      return () => {
        window.removeEventListener('resize', resize);
        if (rafRef.current !== null) {
          cancelAnimationFrame(rafRef.current);
          rafRef.current = null;
        }
      };
    }, []);

    useImperativeHandle(ref, () => ({
      spawnLampSparkles(originXRatio = 0.78, originYRatio = 0.76) {
        if (reducedMotion) return;
        const w = window.innerWidth;
        const h = window.innerHeight;
        const baseX = w * originXRatio;
        const baseY = h * originYRatio;
        const count = 26;

        for (let i = 0; i < count; i++) {
          const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.1;
          const speed = 55 + Math.random() * 115;
          particlesRef.current.push({
            x: baseX + (Math.random() - 0.5) * (w * 0.14),
            y: baseY + (Math.random() - 0.5) * 28,
            vx: Math.cos(angle) * speed * 0.65,
            vy: Math.sin(angle) * speed,
            size: 3.5 + Math.random() * 6.5,
            alpha: 1,
            life: 0,
            maxLife: 1.4 + Math.random() * 0.8,
            color: COLORS[Math.floor(Math.random() * COLORS.length)],
            gravity: -18 + Math.random() * 12,
            rotation: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 3.5,
            shape: Math.random() > 0.3 ? 'star' : 'circle',
            drag: 0.985,
          });
        }
        // Cap active particles for smooth performance
        if (particlesRef.current.length > 78) {
          particlesRef.current = particlesRef.current.slice(-78);
        }
        startLoop();
      },

      spawnPageTurn(direction) {
        if (reducedMotion) return;
        const w = window.innerWidth;
        const h = window.innerHeight;
        const fromRight = direction === 'forward';
        const originX = fromRight ? w - 18 : 18;
        const count = 48;

        for (let i = 0; i < count; i++) {
          const speedX = (180 + Math.random() * 340) * (fromRight ? -1 : 1);
          const speedY = -120 + Math.random() * 190;
          particlesRef.current.push({
            x: originX + (fromRight ? -Math.random() * 26 : Math.random() * 26),
            y: h * (0.12 + Math.random() * 0.76),
            vx: speedX,
            vy: speedY,
            size: 3.5 + Math.random() * 7.5,
            alpha: 1,
            life: 0,
            maxLife: 0.95 + Math.random() * 0.45,
            color: i % 2 === 0 ? '#ffd98a' : '#ffb3d9',
            gravity: 220 + Math.random() * 120,
            rotation: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 6,
            shape: Math.random() > 0.35 ? 'star' : 'circle',
            drag: 0.962,
          });
        }
        if (particlesRef.current.length > 78) {
          particlesRef.current = particlesRef.current.slice(-78);
        }
        startLoop();
      },

      spawnBurstAt(clientX, clientY, countOverride = 48) {
        if (reducedMotion) return;
        const count = countOverride;

        for (let i = 0; i < count; i++) {
          const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
          const speed = 90 + Math.random() * 240;
          particlesRef.current.push({
            x: clientX + (Math.random() - 0.5) * 24,
            y: clientY + (Math.random() - 0.5) * 10,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 40,
            size: 3.5 + Math.random() * 6.5,
            alpha: 1,
            life: 0,
            maxLife: 0.9 + Math.random() * 0.55,
            color: i % 2 === 0 ? '#ffd98a' : '#ffb3d9',
            gravity: 240 + Math.random() * 120,
            rotation: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 6,
            shape: Math.random() > 0.3 ? 'star' : 'circle',
            drag: 0.96,
          });
        }
        if (particlesRef.current.length > 78) {
          particlesRef.current = particlesRef.current.slice(-78);
        }
        startLoop();
      },
    }));

    return <canvas ref={canvasRef} className="glitter-canvas" aria-hidden="true" />;
  }
);
