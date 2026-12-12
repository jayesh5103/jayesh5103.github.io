import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { CheckCircle2, Eye, Lock, RotateCw, ShieldCheck } from 'lucide-react';

interface AuditSignal {
  id: string;
  pillar: 'SEO' | 'AEO' | 'GEO' | 'WCAG' | 'Security';
  label: string;
  weight: number;
  enabled: boolean;
}

const INITIAL_SIGNALS: AuditSignal[] = [
  { id: 'canonical', pillar: 'SEO', label: 'Canonical + Semantic Landmarks + Core Web Vitals', weight: 20, enabled: true },
  { id: 'aeo', pillar: 'AEO', label: 'Answer-First Headings & FAQPage Schema', weight: 20, enabled: true },
  { id: 'geo', pillar: 'GEO', label: 'Entity JSON-LD @graph & AI Discovery Signals', weight: 20, enabled: true },
  { id: 'wcag', pillar: 'WCAG', label: 'WCAG AA Contrast (7.4:1) & Keyboard Focus', weight: 20, enabled: true },
  { id: 'sec', pillar: 'Security', label: 'CSP, HSTS, X-Frame-Options & Input Sanitization', weight: 20, enabled: true },
];

export const Web3dSeoSecurityDemo: React.FC<{ theme: 'light' | 'dark' }> = ({ theme }) => {
  const canvasWrapRef = useRef<HTMLDivElement | null>(null);
  const [wireframe, setWireframe] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [signals, setSignals] = useState<AuditSignal[]>(INITIAL_SIGNALS);

  const wireRef = useRef(wireframe);
  const rotRef = useRef(autoRotate);
  useEffect(() => {
    wireRef.current = wireframe;
  }, [wireframe]);
  useEffect(() => {
    rotRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    const container = canvasWrapRef.current;
    if (!container) return;

    const w = container.clientWidth || 380;
    const h = 290;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(theme === 'dark' ? 0x161816 : 0xeae5db);

    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 50);
    camera.position.set(0, 1.3, 4.4);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.enableZoom = false;

    scene.add(new THREE.AmbientLight(0xffffff, 0.9));
    const keyLight = new THREE.DirectionalLight(0x22d3ee, 1.6);
    keyLight.position.set(4, 6, 4);
    scene.add(keyLight);

    const warmLight = new THREE.DirectionalLight(0xfbbf24, 1.1);
    warmLight.position.set(-4, -2, 3);
    scene.add(warmLight);

    const knotMat = new THREE.MeshStandardMaterial({
      color: theme === 'dark' ? 0x22d3ee : 0x0e7490,
      metalness: 0.65,
      roughness: 0.22,
      wireframe: false,
    });
    const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(0.95, 0.28, 128, 24), knotMat);
    scene.add(knot);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.65, 0.025, 12, 64),
      new THREE.MeshBasicMaterial({ color: theme === 'dark' ? 0x34d399 : 0x15803d })
    );
    ring.rotation.x = Math.PI / 2.4;
    scene.add(ring);

    const onResize = () => {
      if (!container) return;
      const nw = container.clientWidth || 380;
      camera.aspect = nw / h;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, h);
    };
    window.addEventListener('resize', onResize);

    let animId = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      knotMat.wireframe = wireRef.current;
      if (rotRef.current) {
        knot.rotation.y += 0.01;
        knot.rotation.x += 0.004;
        ring.rotation.z -= 0.006;
      }
      controls.update();
      renderer.render(scene, camera);
    };
    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      controls.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) container.removeChild(renderer.domElement);
    };
  }, [theme]);

  const toggleSignal = (id: string) => {
    setSignals((prev) => prev.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s)));
  };

  const totalScore = signals.reduce((acc, s) => acc + (s.enabled ? s.weight : 0), 0);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1.25rem' }}>
      {/* Interactive 3D WebGL Stage */}
      <div
        style={{
          borderRadius: '0.95rem',
          border: '1px solid var(--border-strong)',
          overflow: 'hidden',
          background: 'var(--bg-card)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0.65rem 0.9rem',
            borderBottom: '1px solid var(--border-subtle)',
            fontSize: '0.76rem',
            fontFamily: 'var(--font-mono)',
          }}
        >
          <span>THREE.JS // INTERACTIVE 3D VIEWPORT</span>
          <div style={{ display: 'flex', gap: '0.4rem' }}>
            <button
              type="button"
              onClick={() => setWireframe((v) => !v)}
              className={wireframe ? 'tag-rect tag-rect-inverted' : 'tag-rect'}
              style={{ cursor: 'pointer', fontSize: '0.7rem', padding: '0.2rem 0.45rem' }}
            >
              <Eye size={11} /> Wireframe
            </button>
            <button
              type="button"
              onClick={() => setAutoRotate((v) => !v)}
              className={autoRotate ? 'tag-rect tag-rect-inverted' : 'tag-rect'}
              style={{ cursor: 'pointer', fontSize: '0.7rem', padding: '0.2rem 0.45rem' }}
            >
              <RotateCw size={11} /> Spin
            </button>
          </div>
        </div>

        <div ref={canvasWrapRef} style={{ width: '100%', height: '290px', cursor: 'grab' }} />
        <div style={{ padding: '0.55rem 0.9rem', fontSize: '0.74rem', color: 'var(--text-muted)' }}>
          Drag inside viewport to orbit 3D geometry in real time.
        </div>
      </div>

      {/* Live SEO + AEO + GEO + WCAG + Security Inspector */}
      <div
        style={{
          borderRadius: '0.95rem',
          border: '1px solid var(--border-strong)',
          padding: '1.1rem',
          background: 'var(--bg-card)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '0.9rem',
        }}
      >
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, fontSize: '0.95rem' }}>
              <ShieldCheck size={16} color="var(--accent-farm)" /> SEO · AEO · GEO · WCAG · Security
            </span>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontWeight: 700,
                fontSize: '1.05rem',
                color: totalScore >= 80 ? 'var(--accent-farm)' : 'var(--accent-warm)',
              }}
            >
              {totalScore}/100
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {signals.map((sig) => (
              <button
                key={sig.id}
                type="button"
                onClick={() => toggleSignal(sig.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.6rem',
                  padding: '0.55rem 0.7rem',
                  borderRadius: '0.55rem',
                  border: '1px solid var(--border-subtle)',
                  background: sig.enabled ? 'var(--bg-surface)' : 'transparent',
                  color: 'var(--text-main)',
                  textAlign: 'left',
                  cursor: 'pointer',
                  fontSize: '0.78rem',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <CheckCircle2 size={14} color={sig.enabled ? 'var(--accent-farm)' : 'var(--text-muted)'} />
                  <strong>{sig.pillar}:</strong> {sig.label}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  {sig.enabled ? `+${sig.weight}` : 'OFF'}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div
          style={{
            padding: '0.6rem 0.75rem',
            borderRadius: '0.55rem',
            background: 'var(--bg-page)',
            border: '1px solid var(--border-subtle)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.73rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.45rem',
          }}
        >
          <Lock size={13} color="var(--accent-tech)" />
          <span>
            {totalScore === 100
              ? 'PASS: Hardened CSP/HSTS, WCAG AA & AI-answer ready.'
              : 'Toggle checks above to simulate production readiness.'}
          </span>
        </div>
      </div>
    </div>
  );
};
