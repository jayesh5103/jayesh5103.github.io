import React, { useState } from 'react';
import { FOLDER_PROJECTS, type FolderProject } from '../data/portfolioData';
import { ExternalLink, FolderOpen, Github, Layers, X } from 'lucide-react';

interface ProjectFoldersProps {
  theme: 'light' | 'dark';
}

export const ProjectFolders: React.FC<ProjectFoldersProps> = ({ theme }) => {
  const [selectedId, setSelectedId] = useState<string | null>(FOLDER_PROJECTS[0].id);
  const [archModeIdx, setArchModeIdx] = useState(0);

  const selectedProject: FolderProject | null =
    FOLDER_PROJECTS.find((p) => p.id === selectedId) ?? null;

  const handleSelect = (id: string) => {
    if (selectedId === id) {
      setSelectedId(null);
    } else {
      setSelectedId(id);
      setArchModeIdx(0);
    }
  };

  return (
    <div>
      {/* 2x2 Interactive Folder Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
          gap: '1.15rem',
        }}
      >
        {FOLDER_PROJECTS.map((proj) => {
          const isOpen = selectedId === proj.id;
          return (
            <button
              key={proj.id}
              type="button"
              onClick={() => handleSelect(proj.id)}
              className="folder-card"
              aria-expanded={isOpen}
              style={{
                borderColor: isOpen ? 'var(--bg-inverse)' : 'var(--border-subtle)',
                boxShadow: isOpen ? '0 14px 30px rgba(0,0,0,0.12)' : 'none',
              }}
            >
              {/* Tactile Peeking Paper Sheet Tab */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '0.9rem',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.74rem',
                    padding: '0.24rem 0.55rem',
                    borderRadius: '0.35rem',
                    background: theme === 'dark' ? 'rgba(255,255,255,0.08)' : proj.tint,
                    color: 'var(--text-main)',
                    fontWeight: 600,
                  }}
                >
                  {proj.badge}
                </span>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    fontSize: '0.76rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  <FolderOpen size={14} /> {isOpen ? 'Open' : 'Inspect'}
                </span>
              </div>

              <h3 style={{ margin: '0 0 0.25rem', fontSize: '1.22rem', color: 'var(--text-main)' }}>
                {proj.title}
              </h3>
              <p style={{ margin: '0 0 0.85rem', fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                {proj.subtitle}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                {proj.stack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    style={{
                      fontSize: '0.7rem',
                      fontFamily: 'var(--font-mono)',
                      padding: '0.2rem 0.45rem',
                      borderRadius: '0.25rem',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
                {proj.stack.length > 3 && (
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', alignSelf: 'center' }}>
                    +{proj.stack.length - 3}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Inline Expanding Case Study Drawer */}
      {selectedProject && (
        <article
          aria-label={`${selectedProject.title} Case Study`}
          className="editorial-surface"
          style={{
            marginTop: '1.25rem',
            borderRadius: '1.15rem',
            padding: '1.6rem',
            border: '1px solid var(--border-strong)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: '1rem',
              paddingBottom: '1rem',
              borderBottom: '1px solid var(--border-subtle)',
            }}
          >
            <div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--accent-tech)' }}>
                {selectedProject.badge} · {selectedProject.role}
              </span>
              <h3 style={{ margin: '0.25rem 0 0.35rem', fontSize: '1.45rem' }}>{selectedProject.title}</h3>
              <p style={{ margin: 0, maxWidth: '680px', color: 'var(--text-muted)', lineHeight: 1.55, fontSize: '0.92rem' }}>
                {selectedProject.summary}
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {selectedProject.githubUrl && (
                <a href={selectedProject.githubUrl} target="_blank" rel="noreferrer" className="btn-outline" style={{ padding: '0.5rem 0.9rem', fontSize: '0.8rem' }}>
                  <Github size={14} /> GitHub ↗
                </a>
              )}
              {selectedProject.liveUrl && (
                <a href={selectedProject.liveUrl} target="_blank" rel="noreferrer" className="btn-ink" style={{ padding: '0.5rem 0.9rem', fontSize: '0.8rem' }}>
                  <ExternalLink size={14} /> Live Demo
                </a>
              )}
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label="Close project details"
                style={{
                  background: 'transparent',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '9999px',
                  width: '34px',
                  height: '34px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                }}
              >
                <X size={15} />
              </button>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1.4rem',
              marginTop: '1.25rem',
            }}
          >
            <div>
              <h4 style={{ margin: '0 0 0.4rem', fontSize: '0.92rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)' }}>
                Challenge
              </h4>
              <p style={{ margin: '0 0 1rem', fontSize: '0.89rem', lineHeight: 1.6 }}>{selectedProject.challenge}</p>

              <h4 style={{ margin: '0 0 0.4rem', fontSize: '0.92rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)' }}>
                Impact
              </h4>
              <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: 600, color: 'var(--accent-farm)' }}>
                ✦ {selectedProject.impact}
              </p>
            </div>

            <div>
              <h4 style={{ margin: '0 0 0.45rem', fontSize: '0.92rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)' }}>
                Engineering Approach
              </h4>
              <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.88rem', lineHeight: 1.65 }}>
                {selectedProject.approach.map((step) => (
                  <li key={step} style={{ marginBottom: '0.35rem' }}>
                    {step}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Interactive Architecture Switcher (inspired by SmartOps walkthrough) */}
          {selectedProject.architectureModes && (
            <div
              style={{
                marginTop: '1.25rem',
                padding: '1rem',
                borderRadius: '0.85rem',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.6rem', marginBottom: '0.75rem' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', fontWeight: 600 }}>
                  <Layers size={14} color="var(--accent-tech)" /> Architecture Walkthrough
                </span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {selectedProject.architectureModes.map((mode, idx) => (
                    <button
                      key={mode.label}
                      type="button"
                      onClick={() => setArchModeIdx(idx)}
                      className={archModeIdx === idx ? 'tag-rect tag-rect-inverted' : 'tag-rect'}
                      style={{ cursor: 'pointer' }}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', marginBottom: '0.35rem', color: 'var(--accent-tech)' }}>
                {selectedProject.architectureModes[archModeIdx]?.route}
              </div>
              <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                {selectedProject.architectureModes[archModeIdx]?.detail}
              </p>
            </div>
          )}
        </article>
      )}
    </div>
  );
};
