import { useCallback, useEffect, useState } from 'react';
import { HeroToBioSection } from './components/HeroToBioSection';
import { ProjectFolders } from './components/ProjectFolders';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { ContactSection } from './components/ContactSection';
import { FooterCrowd } from './components/FooterCrowd';
import { AskJayeshAI } from './components/AskJayeshAI';
import { FreelanceView } from './components/FreelanceView';
import { WorldOfJayesh3D } from './components/WorldOfJayesh3D';
import { PROFILE, SKILL_COLUMNS } from './data/portfolioData';
import { ArrowUp, Github, Linkedin, Moon, MoreHorizontal, Sun, X } from 'lucide-react';

type ActiveRoute = 'home' | 'freelance' | 'world';

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [route, setRoute] = useState<ActiveRoute>(() => {
    if (typeof window === 'undefined') return 'home';
    if (window.location.hash === '#/freelance' || window.location.hash === '#freelance') return 'freelance';
    if (window.location.hash === '#/world' || window.location.hash === '#world') return 'world';
    return 'home';
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollAngle, setScrollAngle] = useState(0);

  const navigateRoute = useCallback((next: ActiveRoute) => {
    setRoute(next);
    if (next === 'freelance') window.history.replaceState(null, '', '#/freelance');
    else if (next === 'world') window.history.replaceState(null, '', '#/world');
    else if (window.location.hash.startsWith('#/')) window.history.replaceState(null, '', '#about');
  }, []);

  const handleBackHome = useCallback(() => navigateRoute('home'), [navigateRoute]);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#/freelance' || window.location.hash === '#freelance') setRoute('freelance');
      else if (window.location.hash === '#/world' || window.location.hash === '#world') setRoute('world');
      else setRoute('home');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      setScrollAngle((window.scrollY * 0.18) % 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (route === 'world') {
    return <WorldOfJayesh3D theme={theme} onExit={() => navigateRoute('home')} />;
  }

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      {/* Floating Centered Pill Header (matching reference exactly) */}
      <header
        style={{
          position: 'fixed',
          top: '1.15rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 50,
        }}
      >
        <nav
          aria-label="Floating Navigation"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.45rem 0.55rem 0.45rem 0.95rem',
            borderRadius: '9999px',
            background: '#141413',
            color: '#f7f4ed',
            boxShadow: '0 14px 36px rgba(0, 0, 0, 0.22)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
          }}
        >
          <a
            href="#about"
            onClick={() => navigateRoute('home')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              color: '#f7f4ed',
              textDecoration: 'none',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '0.92rem',
              marginRight: '0.4rem',
            }}
          >
            <span
              style={{
                display: 'inline-block',
                transform: `rotate(${scrollAngle}deg)`,
                transition: 'transform 0.08s linear',
                color: '#f7f4ed',
              }}
            >
              ✦
            </span>
            Jayesh
          </a>

          <button
            type="button"
            onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
            aria-label={theme === 'light' ? 'Toggle dark mode' : 'Toggle light mode'}
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '9999px',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              background: 'rgba(255, 255, 255, 0.08)',
              color: '#f7f4ed',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Navigation menu"
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '9999px',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              background: 'rgba(255, 255, 255, 0.08)',
              color: '#f7f4ed',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <MoreHorizontal size={16} />
          </button>
        </nav>
      </header>

      {/* Navigation Menu Modal */}
      {menuOpen && (
        <div
          role="dialog"
          aria-label="Navigation Menu"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 80,
            background: 'rgba(15, 15, 14, 0.55)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.25rem',
          }}
        >
          <div
            className="editorial-surface"
            style={{
              width: 'min(640px, 100%)',
              borderRadius: '1.5rem',
              padding: '2rem',
              border: '1px solid var(--border-strong)',
              background: 'var(--bg-page)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                JAYESH PATIL · PUNE
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="btn-outline"
                style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}
              >
                close <X size={14} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '1.5rem' }}>
              {[
                ['#projects', 'Projects'],
                ['#biography', 'About'],
                ['#contact', 'Contact'],
              ].map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => {
                    navigateRoute('home');
                    setMenuOpen(false);
                  }}
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(2rem, 4.5vw, 3rem)',
                    fontWeight: 700,
                    color: 'var(--text-main)',
                    textDecoration: 'none',
                    lineHeight: 1.15,
                  }}
                >
                  {label}
                </a>
              ))}
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.6rem',
                paddingTop: '1rem',
                borderTop: '1px solid var(--border-subtle)',
                marginBottom: '1.25rem',
              }}
            >
              <a
                href="#skills"
                onClick={() => {
                  navigateRoute('home');
                  setMenuOpen(false);
                }}
                className="tag-rect"
                style={{ textDecoration: 'none' }}
              >
                Skills
              </a>
              <a
                href="#experience"
                onClick={() => {
                  navigateRoute('home');
                  setMenuOpen(false);
                }}
                className="tag-rect"
                style={{ textDecoration: 'none' }}
              >
                Experience
              </a>
              <button
                type="button"
                onClick={() => {
                  navigateRoute('freelance');
                  setMenuOpen(false);
                }}
                className="tag-rect"
                style={{ cursor: 'pointer' }}
              >
                Freelance
              </button>
              <button
                type="button"
                onClick={() => {
                  navigateRoute('world');
                  setMenuOpen(false);
                }}
                className="tag-rect"
                style={{ cursor: 'pointer' }}
              >
                World of Jayesh
              </button>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
              <a href={`mailto:${PROFILE.email}`} style={{ color: 'var(--text-muted)', fontSize: '0.86rem', textDecoration: 'none' }}>
                {PROFILE.email}
              </a>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <a href={PROFILE.github} target="_blank" rel="noreferrer" className="btn-ink" aria-label="GitHub" style={{ padding: '0.5rem' }}>
                  <Github size={16} />
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="btn-ink" aria-label="LinkedIn" style={{ padding: '0.5rem' }}>
                  <Linkedin size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {route === 'freelance' ? (
        <FreelanceView theme={theme} onBack={handleBackHome} />
      ) : (
        <main>
          {/* 1 & 2. Hero -> Biography Scroll-Flipped Portrait */}
          <HeroToBioSection theme={theme} onOpenWorld={() => navigateRoute('world')} />

          {/* 3. Staggered 3-Column Tech Stack (#skills) */}
          <section
            id="skills"
            className="section-wrap"
            style={{ borderTop: '1px solid var(--border-subtle)' }}
          >
            <div style={{ marginBottom: '2.25rem' }}>
              <h2 style={{ margin: 0, fontSize: 'clamp(2rem, 4.2vw, 3.1rem)' }}>Tech Stack</h2>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: '2rem',
                alignItems: 'start',
              }}
            >
              {SKILL_COLUMNS.map((col) => (
                <div
                  key={col.title}
                  style={{
                    paddingTop: '1.1rem',
                    borderTop: '1px solid var(--border-strong)',
                    marginTop: `${col.offsetTop}px`,
                  }}
                >
                  <h3 style={{ margin: '0 0 1rem', fontSize: '1.12rem' }}>{col.title}</h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                    {col.items.map((item) => (
                      <span
                        key={item.label}
                        className={item.core ? 'tag-rect tag-rect-inverted' : 'tag-rect'}
                      >
                        {item.label}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Featured Projects 2x2 Folder Grid (#projects) */}
          <section
            id="projects"
            className="section-wrap"
            style={{ borderTop: '1px solid var(--border-subtle)' }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: '1rem',
                marginBottom: '2rem',
              }}
            >
              <h2 style={{ margin: 0, fontSize: 'clamp(2rem, 4.2vw, 3.1rem)' }}>Featured Projects</h2>
              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="btn-outline">
                <Github size={15} /> GitHub ↗
              </a>
            </div>

            <ProjectFolders theme={theme} />
          </section>

          {/* 5. Wavy Sinusoidal Experience Timeline (#experience) */}
          <ExperienceTimeline />

          {/* 6. Let's talk. (#contact) */}
          <ContactSection />
        </main>
      )}

      {/* Footer matching reference site (dark upper band + crowd lower band) */}
      <footer style={{ borderTop: '1px solid var(--border-strong)' }}>
        <div style={{ background: '#141413', color: '#f7f4ed', padding: '3rem 1.5rem' }}>
          <div
            style={{
              maxWidth: '1080px',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '2rem',
            }}
          >
            <div>
              <h2 style={{ margin: '0 0 0.5rem', fontSize: '2rem' }}>Jayesh.</h2>
              <p style={{ margin: 0, fontSize: '0.86rem', color: '#a6a298', lineHeight: 1.6 }}>
                Associate AI Engineer Intern @ ZuiGo · MCA @ MES IMCC, Pune · Farming &amp; AI Enthusiast.
              </p>
            </div>

            <div>
              <div style={{ fontSize: '0.76rem', fontFamily: 'var(--font-mono)', color: '#a6a298', marginBottom: '0.65rem' }}>
                EXPLORE
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', fontSize: '0.86rem' }}>
                {[
                  ['#about', 'About'],
                  ['#skills', 'Skills'],
                  ['#projects', 'Projects'],
                  ['#experience', 'Experience'],
                  ['#contact', 'Contact'],
                ].map(([href, label]) => (
                  <a
                    key={href}
                    href={href}
                    onClick={() => navigateRoute('home')}
                    style={{ color: '#f7f4ed', textDecoration: 'none' }}
                  >
                    {label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => navigateRoute('freelance')}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#f7f4ed',
                    padding: 0,
                    fontSize: '0.86rem',
                    cursor: 'pointer',
                  }}
                >
                  Freelance
                </button>
                <button
                  type="button"
                  onClick={() => navigateRoute('world')}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#f7f4ed',
                    padding: 0,
                    fontSize: '0.86rem',
                    cursor: 'pointer',
                  }}
                >
                  World of Jayesh
                </button>
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.76rem', fontFamily: 'var(--font-mono)', color: '#a6a298', marginBottom: '0.65rem' }}>
                GET IN TOUCH
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.84rem' }}>
                <a href={`mailto:${PROFILE.email}`} style={{ color: '#f7f4ed', textDecoration: 'none' }}>
                  {PROFILE.email}
                </a>
                <span style={{ fontSize: '0.78rem', color: '#8a867c' }}>© 2026 Jayesh Patil</span>
              </div>
            </div>
          </div>
        </div>

        {/* Lower Light Paper Crowd Band */}
        <div style={{ background: '#f4f1ea', color: '#141413' }}>
          <div style={{ maxWidth: '1080px', margin: '0 auto', padding: '2.5rem 1.5rem 4.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', fontWeight: 700 }}>
                See you around.
              </span>
              <a
                href="#about"
                onClick={() => navigateRoute('home')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  padding: '0.45rem 0.9rem',
                  borderRadius: '9999px',
                  border: '1px solid rgba(20, 20, 19, 0.25)',
                  color: '#141413',
                  textDecoration: 'none',
                  fontSize: '0.8rem',
                  fontWeight: 500,
                }}
              >
                Back to top <ArrowUp size={13} />
              </a>
            </div>

            <FooterCrowd />
          </div>
        </div>
      </footer>

      {/* Floating Ask AI Assistant (appears after scrolling past hero) */}
      <AskJayeshAI />
    </div>
  );
}

export default App;
