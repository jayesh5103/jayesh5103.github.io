import React, { useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { Check, Copy, Github, Linkedin } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [project, setProject] = useState('');
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Project inquiry from ${name.trim() || 'Website Visitor'}`;
    const body = `Hi Jayesh,\n\nName: ${name}\nEmail: ${email}\n\n${project}`;
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section
      id="contact"
      className="section-wrap"
      style={{ borderTop: '1px solid var(--border-subtle)' }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '3rem',
          alignItems: 'start',
        }}
      >
        {/* Left Opening Column */}
        <div>
          <h2 style={{ margin: '0 0 0.75rem', fontSize: 'clamp(2.3rem, 5vw, 3.6rem)' }}>Let&apos;s talk.</h2>
          <p style={{ margin: '0 0 1.5rem', color: 'var(--text-muted)', fontSize: '0.98rem', lineHeight: 1.6 }}>
            Open to freelance builds, AI engineering collaborations, and full-stack opportunities.
          </p>

          <div style={{ marginBottom: '1.75rem' }}>
            <div style={{ marginBottom: '0.5rem' }}>
              <a
                href={`mailto:${PROFILE.email}`}
                style={{ color: 'var(--text-main)', fontSize: '1.05rem', fontWeight: 600, textDecoration: 'none' }}
              >
                {PROFILE.email}
              </a>
            </div>
            <button type="button" onClick={copyEmail} className="tag-rect" style={{ cursor: 'pointer' }}>
              {copied ? <Check size={12} color="var(--accent-farm)" /> : <Copy size={12} />}
              {copied ? 'Email copied' : 'Copy email address'}
            </button>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="btn-outline">
              <Linkedin size={15} /> LinkedIn
            </a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="btn-outline">
              <Github size={15} /> GitHub
            </a>
          </div>
        </div>

        {/* Right Minimalist Bottom-Bordered Form (exact match to reference) */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
          <div>
            <label htmlFor="inquiry-name" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem' }}>
              Your name
            </label>
            <input
              id="inquiry-name"
              name="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="What should I call you?"
              style={{
                width: '100%',
                padding: '0.65rem 0',
                border: 'none',
                borderBottom: '1px solid var(--border-strong)',
                background: 'transparent',
                color: 'var(--text-main)',
                fontSize: '0.95rem',
              }}
            />
          </div>

          <div>
            <label htmlFor="inquiry-email" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem' }}>
              Email address
            </label>
            <input
              id="inquiry-email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              style={{
                width: '100%',
                padding: '0.65rem 0',
                border: 'none',
                borderBottom: '1px solid var(--border-strong)',
                background: 'transparent',
                color: 'var(--text-main)',
                fontSize: '0.95rem',
              }}
            />
          </div>

          <div>
            <label htmlFor="inquiry-project" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.35rem' }}>
              What do you have in mind?
            </label>
            <textarea
              id="inquiry-project"
              name="project"
              rows={4}
              required
              value={project}
              onChange={(e) => setProject(e.target.value)}
              placeholder="A little about your opportunity or project…"
              style={{
                width: '100%',
                padding: '0.65rem 0',
                border: 'none',
                borderBottom: '1px solid var(--border-strong)',
                background: 'transparent',
                color: 'var(--text-main)',
                fontSize: '0.95rem',
                resize: 'vertical',
                fontFamily: 'inherit',
              }}
            />
          </div>

          <div>
            <button type="submit" className="btn-ink">
              Create email draft ↗
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};
