import React, { useEffect, useRef } from 'react';

interface GlyphBackgroundProps {
  theme: 'light' | 'dark';
}

const CODE_LINES = [
  'const jayesh = {',
  '  name: "Jayesh Patil",',
  '  role: "Associate AI Engineer Intern @ ZuiGo Pvt Ltd",',
  '  education: "MCA @ MES IMCC, Pune",',
  '  passions: ["AI Agents", "Full-Stack", "Smart Farming", "Computer Vision"],',
  '  stack: ["Python", "TypeScript", "FastAPI", "React", "Three.js", "RAG"],',
  '  seoGeoReady: { structuredSchema: true, semanticHtml: true, wcag: "AA" },',
  '};',
  '',
  'export async function buildForClient(idea: FreelanceBrief) {',
  '  const plan = await agent.reflect(idea);',
  '  const agritech = farmTelemetry.sync({ moisture: 68.4, ndvi: 0.84 });',
  '  return deploy({ ...plan, ...agritech, status: "production" });',
  '}',
  '',
  '// Nashik roots -> Pune AI labs -> Worldwide freelance impact',
  'const projects = ["RankEngine-AI", "AI-Code-Reviewer", "docgen-agent", "FarmIQ"];',
  'projects.map((p) => renderCaseStudy(p));',
];

export const GlyphBackground: React.FC<GlyphBackgroundProps> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: -999, y: -999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animId = 0;
    let offset = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    window.addEventListener('mousemove', onMove);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const lineHeight = 26;
      ctx.font = '13px "JetBrains Mono", monospace';
      ctx.textBaseline = 'top';

      const baseAlpha = theme === 'dark' ? 0.08 : 0.065;
      const baseColor = theme === 'dark' ? '244, 241, 234' : '20, 20, 19';
      const glowColor = theme === 'dark' ? '34, 211, 238' : '14, 116, 144';

      const rows = Math.ceil(canvas.height / lineHeight) + 2;
      for (let r = 0; r < rows; r++) {
        const line = CODE_LINES[(r + Math.floor(offset)) % CODE_LINES.length];
        const y = r * lineHeight - (offset % 1) * lineHeight;
        const x = 32 + ((r % 3) * 18);

        const dist = Math.hypot(pointerRef.current.x - (x + 180), pointerRef.current.y - y);
        const boost = dist < 210 ? (1 - dist / 210) * 0.28 : 0;

        ctx.fillStyle = boost > 0.05 ? `rgba(${glowColor}, ${baseAlpha + boost})` : `rgba(${baseColor}, ${baseAlpha})`;
        ctx.fillText(`${line}   ${line}`, x, y);
      }

      if (!prefersReducedMotion) {
        offset += 0.008;
        animId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    />
  );
};
