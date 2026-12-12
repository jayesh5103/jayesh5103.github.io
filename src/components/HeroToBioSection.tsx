import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { GlyphBackground } from './GlyphBackground';

interface HeroToBioSectionProps {
  theme: 'light' | 'dark';
  onOpenWorld: () => void;
}

export const HeroToBioSection: React.FC<HeroToBioSectionProps> = ({ theme, onOpenWorld }) => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const heroSlotRef = useRef<HTMLAnchorElement | null>(null);
  const bioSlotRef = useRef<HTMLDivElement | null>(null);

  const [morphProgress, setMorphProgress] = useState(0);
  const [isDesktop, setIsDesktop] = useState(() => (typeof window !== 'undefined' ? window.innerWidth >= 860 : true));
  const [offsets, setOffsets] = useState({ dx: -255, dy: -560, heroScale: 0.72 });

  const measureSlots = () => {
    const heroEl = heroSlotRef.current;
    const bioEl = bioSlotRef.current;
    if (!heroEl || !bioEl) return;

    const hr = heroEl.getBoundingClientRect();
    const br = bioEl.getBoundingClientRect();
    // Use viewport rects + scrollY invariant difference (since card is inside bioSlotRef without transform applied to bioEl)
    const dx = hr.left + hr.width / 2 - (br.left + br.width / 2);
    const dy = hr.top + hr.height / 2 - (br.top + br.height / 2);
    const heroScale = br.width > 0 ? hr.width / br.width : 0.72;
    setOffsets({ dx, dy, heroScale });
  };

  useLayoutEffect(() => {
    const check = () => {
      const desktop = window.innerWidth >= 860;
      setIsDesktop(desktop);
      if (desktop) measureSlots();
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const onScroll = () => {
      if (prefersReducedMotion) {
        setMorphProgress(1);
        return;
      }
      const bioEl = bioSlotRef.current;
      const heroEl = heroSlotRef.current;
      if (!bioEl || !heroEl) {
        const vh = window.innerHeight || 800;
        setMorphProgress(Math.max(0, Math.min(1, window.scrollY / (vh * 0.9))));
        return;
      }
      // Transition completes as bio section reaches the center of the viewport
      const targetScroll = Math.max(480, (bioEl.getBoundingClientRect().top + window.scrollY) - (window.innerHeight * 0.22));
      const p = Math.max(0, Math.min(1, window.scrollY / targetScroll));
      setMorphProgress(p);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isDesktop]);

  const inv = 1 - morphProgress;
  const tx = isDesktop ? offsets.dx * inv : 0;
  const ty = isDesktop ? offsets.dy * inv : 0;
  const scale = offsets.heroScale + (1 - offsets.heroScale) * morphProgress;
  const rotateY = morphProgress * 180;
  const radius = Math.round(2 + 14 * morphProgress);

  return (
    <div ref={wrapperRef} style={{ position: 'relative' }}>
      {/* HERO SECTION (#about) */}
      <section
        id="about"
        style={{
          position: 'relative',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '6.2rem 1.5rem 1.8rem',
          overflow: 'visible',
        }}
      >
        <GlyphBackground theme={theme} />

        <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', maxWidth: '960px', marginTop: '1.25rem' }}>
          <h1
            style={{
              margin: '0 0 0.75rem',
              fontSize: 'clamp(2.4rem, 6.4vw, 5.1rem)',
              fontWeight: 700,
              lineHeight: 0.98,
              letterSpacing: '-0.04em',
            }}
          >
            <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>&lt; </span>
            AI &amp; FULL-STACK ENGINEER
            <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}> /&gt;</span>
          </h1>

          <p
            style={{
              margin: '0 auto',
              fontFamily: 'var(--font-mono)',
              fontSize: 'clamp(0.84rem, 1.5vw, 1rem)',
              color: 'var(--text-muted)',
            }}
          >
            &#123;&#123; /AI &amp; FULL-STACK DEVELOPMENT · AGRITECH &#125;&#125;
          </p>
        </div>

        {/* Centered Hero Portrait Slot (rendered inline on mobile, targeted by 3D flip card on desktop) */}
        <a
          ref={heroSlotRef}
          href="#biography"
          aria-label="Scroll to biography"
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'block',
            width: 'min(275px, 66vw)',
            aspectRatio: '3 / 4',
            marginTop: '1.25rem',
            borderRadius: '4px',
            overflow: 'hidden',
            border: isDesktop ? 'none' : '1px solid var(--border-strong)',
          }}
        >
          {!isDesktop && (
            <img
              src="/images/jayesh-portrait.jpg"
              alt="Jayesh Patil portrait"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          )}
        </a>

        <div
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: '1080px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.76rem',
            color: 'var(--text-muted)',
            zIndex: 2,
            marginTop: '0.9rem',
          }}
        >
          <span>©2026</span>
          <button
            type="button"
            onClick={onOpenWorld}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-main)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.76rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            World of Jayesh ↗
          </button>
        </div>
      </section>

      {/* BIOGRAPHY SECTION (#biography) receiving the 3D-flipped portrait */}
      <section id="biography" className="section-wrap" style={{ position: 'relative', minHeight: '90vh', display: 'flex', alignItems: 'center' }}>
        <div
          style={{
            width: '100%',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2.75rem',
            alignItems: 'center',
          }}
        >
          <div>
            <h2 style={{ margin: '0 0 0.75rem', fontSize: 'clamp(2.1rem, 4.2vw, 3.2rem)' }}>
              Hi, I&apos;m Jayesh.
            </h2>
            <p style={{ margin: '0 0 1rem', fontSize: '1.08rem', fontWeight: 600, color: 'var(--accent-tech)' }}>
              Associate AI Engineer Intern @ ZuiGo Pvt Ltd · MCA @ MES IMCC, Pune.
            </p>
            <p style={{ margin: '0 0 1rem', fontSize: '0.98rem', color: 'var(--text-muted)', lineHeight: 1.72 }}>
              I engineer autonomous AI workflows, RAG pipelines, computer vision verification models, and fast
              full-stack web &amp; mobile products. Previously a Software Developer at{' '}
              <strong>Hummingbyte Pvt Ltd</strong>, I enjoy turning complex operational workflows into clean, reliable software.
            </p>
            <p style={{ margin: '0 0 1.65rem', fontSize: '0.98rem', color: 'var(--text-muted)', lineHeight: 1.72 }}>
              Alongside tech, I carry a genuine passion for <strong>farming and agriculture</strong>. Connecting
              practical grower intuition with soil sensors, precision irrigation models, and FarmIQ agritech keeps my
              work grounded in real-world impact.
            </p>

            <a href="#projects" className="btn-ink">
              Explore projects ↗
            </a>
          </div>

          {/* Right Column Portrait Slot with Scroll-Driven 3D Flip Card */}
          <div
            ref={bioSlotRef}
            style={{ justifySelf: 'center', width: 'min(400px, 100%)', aspectRatio: '3 / 4', position: 'relative', zIndex: 5 }}
          >
            {isDesktop ? (
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  position: 'relative',
                  transformStyle: 'preserve-3d',
                  transform: `perspective(1200px) translate(${tx}px, ${ty}px) scale(${scale}) rotateY(${rotateY}deg)`,
                  borderRadius: `${radius}px`,
                  willChange: morphProgress > 0 && morphProgress < 1 ? 'transform' : 'auto',
                  boxShadow: '0 24px 55px rgba(0, 0, 0, 0.14)',
                  pointerEvents: 'none',
                }}
              >
                {/* Front Face (visible centered in Hero at scrollY=0) */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backfaceVisibility: 'hidden',
                    borderRadius: `${radius}px`,
                    overflow: 'hidden',
                    border: '1px solid var(--border-strong)',
                  }}
                >
                  <img
                    src="/images/jayesh-portrait.jpg"
                    alt="Jayesh Patil portrait"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>

                {/* Back Face (lands smoothly at rotateY(180deg) in #biography) */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                    borderRadius: `${radius}px`,
                    overflow: 'hidden',
                    border: '1px solid var(--border-strong)',
                  }}
                >
                  <img
                    src="/images/jayesh-portrait.jpg"
                    alt="Jayesh Patil — AI Engineer and Full-Stack Developer"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transform: 'scaleX(-1)' }}
                  />
                </div>
              </div>
            ) : (
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  border: '1px solid var(--border-strong)',
                }}
              >
                <img
                  src="/images/jayesh-portrait.jpg"
                  alt="Jayesh Patil — AI Engineer and Full-Stack Developer"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
