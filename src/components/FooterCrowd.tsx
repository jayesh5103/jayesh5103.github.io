import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

interface CrowdPedestrian {
  spriteIdx: number;
  x: number;
  speed: number;
  dir: 1 | -1;
  height: number;
  layer: 'back' | 'front';
}

const CROWD_SRCS = [
  '/images/crowd-01.png',
  '/images/crowd-02.png',
  '/images/crowd-03.png',
  '/images/crowd-04.png',
  '/images/crowd-05.png',
  '/images/crowd-06.png',
];

export const FooterCrowd: React.FC = () => {
  const backCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const frontCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const backCanvas = backCanvasRef.current;
    const frontCanvas = frontCanvasRef.current;
    if (!backCanvas || !frontCanvas) return;
    const backCtx = backCanvas.getContext('2d');
    const frontCtx = frontCanvas.getContext('2d');
    if (!backCtx || !frontCtx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      pausedRef.current = true;
      setPaused(true);
    }

    const sprites: HTMLImageElement[] = CROWD_SRCS.map((src) => {
      const img = new Image();
      img.src = src;
      return img;
    });

    const resize = () => {
      const parent = backCanvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth;
      const h = 380;
      backCanvas.width = w * dpr;
      backCanvas.height = h * dpr;
      frontCanvas.width = w * dpr;
      frontCanvas.height = h * dpr;
      backCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      frontCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // 105 pedestrians split between back (smaller, behind Jayesh) and front (larger, passing across Jayesh)
    const stageWidth = backCanvas.parentElement?.clientWidth || 1080;
    const walkers: CrowdPedestrian[] = Array.from({ length: 105 }, (_, i) => {
      const layer = i % 2 === 0 ? 'back' : 'front';
      return {
        spriteIdx: i % CROWD_SRCS.length,
        x: Math.random() * stageWidth,
        speed: layer === 'back' ? 38 + Math.random() * 42 : 68 + Math.random() * 72,
        dir: i % 2 === 0 ? 1 : -1,
        height: layer === 'back' ? 140 + Math.random() * 28 : 210 + Math.random() * 44,
        layer,
      };
    });

    let animId = 0;
    let last = performance.now();

    const drawLayer = (ctx: CanvasRenderingContext2D, layer: 'back' | 'front', alpha: number) => {
      const cssW = ctx.canvas.parentElement?.clientWidth || 1080;
      const cssH = 380;
      const groundY = layer === 'back' ? cssH - 22 : cssH - 8;
      ctx.clearRect(0, 0, cssW, cssH);

      walkers.forEach((w) => {
        if (w.layer !== layer) return;
        const img = sprites[w.spriteIdx];
        if (!img.complete || img.naturalWidth === 0) return;

        const aspect = img.naturalWidth / img.naturalHeight;
        const drawH = w.height;
        const drawW = drawH * aspect;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(w.x, groundY);
        if (w.dir === -1) ctx.scale(-1, 1);
        ctx.drawImage(img, -drawW / 2, -drawH, drawW, drawH);
        ctx.restore();
      });
    };

    const tick = (now: number) => {
      animId = requestAnimationFrame(tick);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      const cssW = backCanvas.parentElement?.clientWidth || 1080;
      if (!pausedRef.current) {
        walkers.forEach((p) => {
          p.x += p.speed * p.dir * dt;
          if (p.x > cssW + 120) p.x = -120;
          if (p.x < -120) p.x = cssW + 120;
        });
      }

      drawLayer(backCtx, 'back', 0.85);
      drawLayer(frontCtx, 'front', 0.98);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <div
        onClick={() => setPaused((p) => !p)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setPaused((p) => !p);
          }
        }}
        aria-label={paused ? 'JAYESH. Resume crowd animation' : 'JAYESH. Pause crowd animation'}
        style={{
          position: 'relative',
          width: '100%',
          height: '380px',
          overflow: 'hidden',
          cursor: 'pointer',
        }}
      >
        <canvas
          ref={backCanvasRef}
          className="footer-crowd-back"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 1 }}
        />

        <img
          src="/images/jayesh-standing.png"
          alt="Jayesh Patil standing illustration"
          style={{
            position: 'absolute',
            bottom: '16px',
            left: '50%',
            transform: 'translateX(-50%)',
            height: '290px',
            width: 'auto',
            zIndex: 2,
            pointerEvents: 'none',
            userSelect: 'none',
          }}
        />

        <canvas
          ref={frontCanvasRef}
          className="footer-crowd-front"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 3 }}
        />
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          paddingTop: '0.85rem',
          borderTop: '1px solid rgba(20, 20, 19, 0.14)',
          fontSize: '0.82rem',
          color: '#5c5952',
        }}
      >
        <span>Finally, some traffic on my website.</span>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            padding: '0.35rem 0.72rem',
            borderRadius: '0.4rem',
            border: '1px solid rgba(20, 20, 19, 0.22)',
            background: '#ebe6dc',
            color: '#141413',
            fontSize: '0.78rem',
            fontWeight: 500,
            cursor: 'pointer',
          }}
        >
          {paused ? <Play size={12} /> : <Pause size={12} />}
          {paused ? 'Resume crowd animation' : 'Pause crowd animation'}
        </button>
      </div>
    </div>
  );
};
