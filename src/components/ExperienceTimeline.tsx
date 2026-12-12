import React from 'react';
import { TIMELINE_NODES } from '../data/portfolioData';

// Vertex Y positions matching the 5-node cubic Bezier curve peaks/troughs
const VERTEX_Y = [43, 143, 63, 143, 63];

export const ExperienceTimeline: React.FC = () => {
  return (
    <section
      id="experience"
      className="section-wrap"
      style={{ borderTop: '1px solid var(--border-subtle)' }}
    >
      <div style={{ marginBottom: '2.5rem' }}>
        <h2 style={{ margin: '0 0 0.35rem', fontSize: 'clamp(2rem, 4.2vw, 3.1rem)' }}>Experience.</h2>
        <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '1rem' }}>
          Current work. Back to the foundations.
        </p>
      </div>

      {/* Exact 5-Vertex Sinusoidal Wavy Road SVG + Nodes */}
      <div style={{ position: 'relative', width: '100%' }}>
        <svg
          viewBox="0 0 895 190"
          preserveAspectRatio="none"
          aria-hidden="true"
          style={{ width: '100%', height: '175px', display: 'block', overflow: 'visible' }}
        >
          <path
            d="M 80 43 C 172 43, 172 143, 264 143 C 356 143, 356 63, 448 63 C 540 63, 540 143, 632 143 C 724 143, 724 63, 816 63"
            fill="none"
            stroke="var(--border-subtle)"
            strokeWidth="2.5"
          />
          <path
            d="M 80 43 C 172 43, 172 143, 264 143 C 356 143, 356 63, 448 63 C 540 63, 540 143, 632 143"
            fill="none"
            stroke="var(--bg-inverse)"
            strokeWidth="2.2"
          />
          <path
            d="M 632 143 C 724 143, 724 63, 816 63"
            fill="none"
            stroke="var(--bg-inverse)"
            strokeWidth="2.2"
            strokeDasharray="6 6"
          />

          {/* Markers directly on the 5 curve vertices */}
          {[80, 264, 448, 632, 816].map((cx, idx) => {
            const cy = VERTEX_Y[idx];
            const isCurrent = idx === 0;
            return (
              <g key={cx}>
                <circle
                  cx={cx}
                  cy={cy}
                  r={isCurrent ? 11 : 9}
                  fill={isCurrent ? 'var(--bg-inverse)' : 'var(--bg-page)'}
                  stroke="var(--bg-inverse)"
                  strokeWidth="2.2"
                />
                <circle
                  cx={cx}
                  cy={cy}
                  r={3.2}
                  fill={isCurrent ? 'var(--text-inverse)' : 'var(--bg-inverse)'}
                />
              </g>
            );
          })}
        </svg>

        {/* 5 Clean Editorial Stop Columns beneath vertices */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(165px, 1fr))',
            gap: '1.5rem',
            marginTop: '0.5rem',
          }}
        >
          {TIMELINE_NODES.map((node) => (
            <article key={node.id}>
              <p style={{ margin: '0 0 0.45rem', fontSize: '0.74rem', fontFamily: 'var(--font-mono)' }}>
                {node.current ? (
                  <span
                    style={{
                      display: 'inline-block',
                      padding: '0.18rem 0.5rem',
                      borderRadius: '0.25rem',
                      background: 'var(--bg-inverse)',
                      color: 'var(--text-inverse)',
                      fontWeight: 600,
                    }}
                  >
                    {node.period}
                  </span>
                ) : (
                  <span style={{ color: 'var(--text-muted)' }}>{node.period}</span>
                )}
              </p>
              <h3 style={{ margin: '0 0 0.25rem', fontSize: '1.02rem' }}>{node.title}</h3>
              <p style={{ margin: '0 0 0.4rem', fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-main)' }}>
                {node.org}
              </p>
              <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                {node.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
