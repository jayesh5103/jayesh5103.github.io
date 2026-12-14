import React, { useEffect, useRef, useState } from 'react';
import { FAQ_ITEMS, FREELANCE_DECK, PROFILE, type FreelanceDemoId } from '../data/portfolioData';
import { Web3dSeoSecurityDemo } from './freelanceDemos/Web3dSeoSecurityDemo';
import { AppSoftwareDemo } from './freelanceDemos/AppSoftwareDemo';
import { IndustryAutomationDemo } from './freelanceDemos/IndustryAutomationDemo';
import { ComputerVisionDemo } from './freelanceDemos/ComputerVisionDemo';
import { AiMlAgentDemo } from './freelanceDemos/AiMlAgentDemo';
import { RagKnowledgeDemo } from './freelanceDemos/RagKnowledgeDemo';
import { ArrowDown, ArrowLeft, ChevronDown } from 'lucide-react';

interface FreelanceViewProps {
  theme: 'light' | 'dark';
  onBack: () => void;
}

export const FreelanceView: React.FC<FreelanceViewProps> = ({ theme, onBack }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragTilt, setDragTilt] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const dragStartY = useRef<number | null>(null);
  const movedRef = useRef(false);

  const activeCard = FREELANCE_DECK[activeIndex] ?? FREELANCE_DECK[0];

  const onBackRef = useRef(onBack);
  onBackRef.current = onBack;

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onBackRef.current();
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        setActiveIndex((i) => (i + 1) % FREELANCE_DECK.length);
      }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        setActiveIndex((i) => (i - 1 + FREELANCE_DECK.length) % FREELANCE_DECK.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartY.current = e.clientY;
    movedRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartY.current === null) return;
    const dy = e.clientY - dragStartY.current;
    if (Math.abs(dy) > 4) movedRef.current = true;
    const tilt = Math.max(-90, Math.min(0, -dy * 0.45));
    setDragTilt(tilt);
  };

  const handlePointerUp = () => {
    if (dragStartY.current === null) return;
    const shouldAdvance = !movedRef.current || dragTilt <= -32;
    dragStartY.current = null;
    setDragTilt(0);
    if (shouldAdvance) {
      setActiveIndex((i) => (i + 1) % FREELANCE_DECK.length);
    }
  };

  const renderActiveDemo = (id: FreelanceDemoId) => {
    switch (id) {
      case 'web-3d-seo':
        return <Web3dSeoSecurityDemo theme={theme} />;
      case 'app-software':
        return <AppSoftwareDemo />;
      case 'industry-automation':
        return <IndustryAutomationDemo />;
      case 'computer-vision':
        return <ComputerVisionDemo />;
      case 'ai-ml-agents':
        return <AiMlAgentDemo />;
      case 'rag-systems':
        return <RagKnowledgeDemo />;
    }
  };

  return (
    <div style={{ minHeight: '100vh', paddingTop: '6rem', paddingBottom: '5rem' }}>
      <div className="section-wrap" style={{ paddingTop: '1.5rem' }}>
        {/* Back link & Counter */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
          <button type="button" onClick={onBack} className="btn-outline">
            <ArrowLeft size={14} /> Back to Portfolio
          </button>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            {String(activeIndex + 1).padStart(2, '0')} / {String(FREELANCE_DECK.length).padStart(2, '0')}
          </span>
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--text-muted)', letterSpacing: '0.08em' }}>
            THE DEMO COLLECTION
          </span>
          <h1 style={{ margin: '0.4rem 0 0.65rem', fontSize: 'clamp(2.2rem, 5vw, 3.8rem)' }}>
            Interactive Freelance Demos.
          </h1>
          <p style={{ margin: 0, color: 'var(--text-muted)', maxWidth: '660px', fontSize: '1rem', lineHeight: 1.6 }}>
            Click or drag down on the 3D card stack—or pick any pillar below—to test live demos across 3D Web, SEO/AEO/GEO/WCAG, Security, Apps, Industry Automations, Computer Vision, AI/ML, and RAG.
          </p>
        </div>

        {/* Category Selector Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.75rem' }}>
          {FREELANCE_DECK.map((card, idx) => (
            <button
              key={card.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={activeIndex === idx ? 'tag-rect tag-rect-inverted' : 'tag-rect'}
              style={{ cursor: 'pointer' }}
            >
              {card.category}
            </button>
          ))}
        </div>

        {/* Rolodex 3D Perspective Hinge-Down Deck (scroll-friendly: never traps page wheel/touch scroll) */}
        <div
          role="region"
          aria-label="Freelance Service Card Deck"
          tabIndex={0}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{
            position: 'relative',
            width: 'min(700px, 100%)',
            height: '460px',
            margin: '0 auto 1.25rem',
            paddingTop: '125px',
            perspective: '1764px',
            perspectiveOrigin: '50% -260px',
            cursor: 'pointer',
            userSelect: 'none',
            touchAction: 'pan-y',
          }}
        >
          {FREELANCE_DECK.map((card, idx) => {
            const rel = idx - activeIndex;
            const isPast = rel < 0;
            const isFront = rel === 0;
            const depth = Math.max(0, rel);

            let transformStr = `translate3d(0px, 0px, ${-depth * 60}px) rotateX(0deg)`;
            let opacity = 1;
            if (isPast) {
              transformStr = `translate3d(0px, ${rel * 0.8}px, 0px) rotateX(-90deg)`;
              opacity = 0;
            } else if (isFront) {
              transformStr = `translate3d(0px, 0px, 0px) rotateX(${dragTilt}deg)`;
            }

            return (
              <div
                key={card.id}
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  top: '125px',
                  height: '315px',
                  borderRadius: '1.1rem',
                  padding: '1.75rem',
                  background: theme === 'dark' ? card.bgDark : card.bgLight,
                  border: '1px solid var(--border-strong)',
                  boxShadow: isFront ? '0 26px 55px rgba(0,0,0,0.16)' : '0 10px 24px rgba(0,0,0,0.08)',
                  transformOrigin: 'bottom center',
                  transform: transformStr,
                  opacity,
                  zIndex: isPast ? 0 : FREELANCE_DECK.length - depth,
                  transition:
                    dragStartY.current !== null && isFront
                      ? 'none'
                      : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.32s ease',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                      {card.category}
                    </span>
                    <span className="tag-rect" style={{ fontSize: '0.72rem' }}>
                      {card.timeline}
                    </span>
                  </div>
                  <h2 style={{ margin: '0 0 0.45rem', fontSize: 'clamp(1.3rem, 2.5vw, 1.8rem)' }}>{card.title}</h2>
                  <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                    {card.tagline}
                  </p>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.6rem' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {card.deliverables.map((item) => (
                      <span key={item} className="tag-rect" style={{ fontSize: '0.74rem' }}>
                        ✓ {item}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={(e) => {
                      e.stopPropagation();
                      const el = document.getElementById('live-demo-stage');
                      if (el) {
                        const targetTop = el.getBoundingClientRect().top + window.scrollY - 84;
                        window.scrollTo({ top: targetTop, behavior: 'smooth' });
                      }
                    }}
                    className="btn-ink"
                    style={{ padding: '0.42rem 0.8rem', fontSize: '0.75rem' }}
                  >
                    Live Demo <ArrowDown size={12} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <p style={{ textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--text-muted)', marginBottom: '2.5rem' }}>
          Click or drag to flip · Esc to return
        </p>

        {/* Live Interactive Client Demo Workbench synced to Active Card */}
        <section
          id="live-demo-stage"
          aria-label="Live Interactive Client Demo"
          className="editorial-surface"
          style={{
            borderRadius: '1.25rem',
            padding: 'clamp(1.2rem, 3vw, 1.85rem)',
            border: '1px solid var(--border-strong)',
            marginBottom: '4rem',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
              paddingBottom: '1rem',
              marginBottom: '1.25rem',
              borderBottom: '1px solid var(--border-subtle)',
            }}
          >
            <div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--accent-tech)' }}>
                INTERACTIVE CLIENT DEMO · {activeCard.category}
              </span>
              <h2 style={{ margin: '0.2rem 0 0', fontSize: 'clamp(1.3rem, 2.5vw, 1.75rem)' }}>
                {activeCard.title}
              </h2>
            </div>

            <a
              href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(`Freelance Demo Inquiry: ${activeCard.title}`)}`}
              className="btn-ink"
              style={{ padding: '0.52rem 1rem', fontSize: '0.8rem' }}
            >
              Request This Build ↗
            </a>
          </div>

          {renderActiveDemo(activeCard.id)}
        </section>

        {/* Freelance FAQ Accordion */}
        <section aria-label="Freelance Questions" style={{ maxWidth: '820px', margin: '0 auto 3rem' }}>
          <h2 style={{ margin: '0 0 1.25rem', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
            Frequently Asked Questions
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.question}
                  style={{
                    borderRadius: '0.9rem',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-subtle)',
                    overflow: 'hidden',
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    style={{
                      width: '100%',
                      padding: '1rem 1.2rem',
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--text-main)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      textAlign: 'left',
                      fontSize: '0.96rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        flexShrink: 0,
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                      }}
                    />
                  </button>
                  {isOpen && (
                    <div style={{ padding: '0 1.2rem 1.1rem', color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.65 }}>
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <div style={{ textAlign: 'center' }}>
          <a href={`mailto:${PROFILE.email}?subject=${encodeURIComponent('Freelance Inquiry')}`} className="btn-ink">
            Start a project with Jayesh ↗
          </a>
        </div>
      </div>
    </div>
  );
};
