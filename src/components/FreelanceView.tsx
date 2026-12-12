import React, { useEffect, useRef, useState } from 'react';
import { FAQ_ITEMS, FREELANCE_DECK, PROFILE } from '../data/portfolioData';
import { ArrowLeft, ChevronDown } from 'lucide-react';

interface FreelanceViewProps {
  theme: 'light' | 'dark';
  onBack: () => void;
}

export const FreelanceView: React.FC<FreelanceViewProps> = ({ theme, onBack }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragTilt, setDragTilt] = useState(0); // 0 to -90deg during vertical drag
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const dragStartY = useRef<number | null>(null);
  const movedRef = useRef(false);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onBack();
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        setActiveIndex((i) => (i + 1) % FREELANCE_DECK.length);
      }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        setActiveIndex((i) => (i - 1 + FREELANCE_DECK.length) % FREELANCE_DECK.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onBack]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartY.current = e.clientY;
    movedRef.current = false;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartY.current === null) return;
    const dy = e.clientY - dragStartY.current;
    if (Math.abs(dy) > 4) movedRef.current = true;
    // Dragging downward hinges the front card down from 0deg toward -90deg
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

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaY) < 18) return;
    e.preventDefault();
    if (e.deltaY > 0) {
      setActiveIndex((i) => (i + 1) % FREELANCE_DECK.length);
    } else {
      setActiveIndex((i) => (i - 1 + FREELANCE_DECK.length) % FREELANCE_DECK.length);
    }
  };

  return (
    <div style={{ minHeight: '100vh', paddingTop: '6rem', paddingBottom: '5rem' }}>
      <div className="section-wrap" style={{ paddingTop: '1.5rem' }}>
        {/* Back link & Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
          <button type="button" onClick={onBack} className="btn-outline">
            <ArrowLeft size={14} /> Back to Portfolio
          </button>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            {String(activeIndex + 1).padStart(2, '0')} / {String(FREELANCE_DECK.length).padStart(2, '0')}
          </span>
        </div>

        <div style={{ marginBottom: '2.5rem' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--text-muted)', letterSpacing: '0.08em' }}>
            THE DEMO COLLECTION
          </span>
          <h1 style={{ margin: '0.4rem 0 0.65rem', fontSize: 'clamp(2.2rem, 5vw, 3.8rem)' }}>
            Freelance Engineering &amp; Web Builds.
          </h1>
          <p style={{ margin: 0, color: 'var(--text-muted)', maxWidth: '620px', fontSize: '1rem', lineHeight: 1.6 }}>
            Click or drag down to flip each card forward in the stack · Use arrow keys or click tabs below.
          </p>
        </div>

        {/* Category Selector Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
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

        {/* Rolodex 3D Perspective Hinge-Down Deck (matching /freelance .td-root / .td-scene) */}
        <div
          role="region"
          aria-label="Freelance Service Card Deck"
          tabIndex={0}
          onWheel={handleWheel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{
            position: 'relative',
            width: 'min(680px, 100%)',
            height: '440px',
            margin: '0 auto 2rem',
            paddingTop: '110px',
            perspective: '1764px',
            perspectiveOrigin: '50% -260px',
            cursor: 'grab',
            userSelect: 'none',
            touchAction: 'none',
          }}
        >
          {FREELANCE_DECK.map((card, idx) => {
            const rel = idx - activeIndex;
            const isPast = rel < 0;
            const isFront = rel === 0;
            const depth = Math.max(0, rel);

            // Rolodex motion: past cards rest hinged flat at -90deg; front card rotates 0 -> dragTilt; future cards stack along -Z
            let transformStr = `translate3d(0px, 0px, ${-depth * 70}px) rotateX(0deg)`;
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
                  top: '110px',
                  height: '310px',
                  borderRadius: '1.1rem',
                  padding: '1.8rem',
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
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                      {card.category}
                    </span>
                    <span className="tag-rect" style={{ fontSize: '0.72rem' }}>
                      {card.timeline}
                    </span>
                  </div>
                  <h2 style={{ margin: '0 0 0.5rem', fontSize: 'clamp(1.35rem, 2.6vw, 1.85rem)' }}>{card.title}</h2>
                  <p style={{ margin: 0, fontSize: '0.94rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                    {card.tagline}
                  </p>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  {card.deliverables.map((item) => (
                    <span key={item} className="tag-rect" style={{ fontSize: '0.76rem' }}>
                      ✓ {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <p style={{ textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--text-muted)', marginBottom: '4rem' }}>
          Click or drag to flip · Esc to return
        </p>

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
