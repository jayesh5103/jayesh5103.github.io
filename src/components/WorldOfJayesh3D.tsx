import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { JOURNEY_CHAPTERS, type JourneyChapter } from '../data/portfolioData';
import { ArrowLeft, Compass, Globe, MapPin, Navigation, Pause, Play, X } from 'lucide-react';

interface WorldOfJayesh3DProps {
  theme: 'light' | 'dark';
  onExit: () => void;
}

const ROAD_RADIUS = 4.65;

function createMotorcycleRider() {
  const root = new THREE.Group();

  const frameMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.6 });
  const tankMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.3, metalness: 0.3 });
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.85 });
  const riderSuitMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.6 });
  const helmetMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25 });

  // Wheels
  const wheelGeo = new THREE.TorusGeometry(0.24, 0.08, 10, 20);
  wheelGeo.rotateY(Math.PI / 2);

  const frontWheel = new THREE.Mesh(wheelGeo, wheelMat);
  frontWheel.position.set(0, 0.26, 0.45);
  const backWheel = new THREE.Mesh(wheelGeo, wheelMat);
  backWheel.position.set(0, 0.26, -0.45);
  root.add(frontWheel, backWheel);

  // Chassis & Tank
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.9), frameMat);
  chassis.position.set(0, 0.4, 0);
  const tank = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.2, 0.38), tankMat);
  tank.position.set(0, 0.56, 0.14);
  const handlebar = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.05, 0.06), frameMat);
  handlebar.position.set(0, 0.72, 0.34);
  const headlight = new THREE.Mesh(
    new THREE.SphereGeometry(0.08, 10, 10),
    new THREE.MeshBasicMaterial({ color: 0xfef08a })
  );
  headlight.position.set(0, 0.62, 0.5);
  root.add(chassis, tank, handlebar, headlight);

  // Rider
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.44, 0.22), riderSuitMat);
  torso.position.set(0, 0.84, -0.05);
  torso.rotation.x = 0.22;
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 14), helmetMat);
  helmet.position.set(0, 1.18, 0.04);
  root.add(torso, helmet);

  return { root, frontWheel, backWheel };
}

export const WorldOfJayesh3D: React.FC<WorldOfJayesh3DProps> = ({ theme, onExit }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [entryChosen, setEntryChosen] = useState(false);
  const [autopilot, setAutopilot] = useState(true);
  const [globeView, setGlobeView] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeChapter, setActiveChapter] = useState<JourneyChapter>(JOURNEY_CHAPTERS[0]);
  const [speedKmh, setSpeedKmh] = useState(0);

  const autopilotRef = useRef(true);
  const globeViewRef = useRef(false);
  const targetChapterRef = useRef<JourneyChapter | null>(null);

  useEffect(() => {
    autopilotRef.current = autopilot;
  }, [autopilot]);

  useEffect(() => {
    globeViewRef.current = globeView;
  }, [globeView]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const skyColor = theme === 'dark' ? 0x0f1720 : 0xdbe9ee;
    scene.background = new THREE.Color(skyColor);
    scene.fog = new THREE.FogExp2(skyColor, 0.018);

    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 140);
    camera.position.set(0, 7.2, 12.8);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI / 2 - 0.08;
    controls.minDistance = 4.5;
    controls.maxDistance = 24;

    scene.add(new THREE.AmbientLight(0xffffff, 1.05));
    const sun = new THREE.DirectionalLight(0xfffbeb, 1.35);
    sun.position.set(10, 16, 8);
    scene.add(sun);

    // Miniature Planet Island: Teal Ocean + Warm Sand Ring + Lush Terrain + Road Loop
    const ocean = new THREE.Mesh(
      new THREE.CylinderGeometry(10.5, 9.5, 0.55, 64),
      new THREE.MeshStandardMaterial({ color: theme === 'dark' ? 0x0f3b4c : 0x3f9bb2, roughness: 0.25 })
    );
    ocean.position.y = -0.36;
    scene.add(ocean);

    const beach = new THREE.Mesh(
      new THREE.CylinderGeometry(8.1, 8.2, 0.25, 56),
      new THREE.MeshStandardMaterial({ color: 0xe6d3a7, roughness: 0.9 })
    );
    beach.position.y = -0.18;
    scene.add(beach);

    const grass = new THREE.Mesh(
      new THREE.CylinderGeometry(7.2, 7.2, 0.28, 48),
      new THREE.MeshStandardMaterial({ color: theme === 'dark' ? 0x1e3a28 : 0x86b877, roughness: 0.88 })
    );
    grass.position.y = -0.09;
    scene.add(grass);

    const road = new THREE.Mesh(
      new THREE.RingGeometry(ROAD_RADIUS - 0.52, ROAD_RADIUS + 0.52, 64),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.85, side: THREE.DoubleSide })
    );
    road.rotation.x = -Math.PI / 2;
    road.position.y = 0.06;
    scene.add(road);

    // Scenic trees & palms around the island
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x78553a, roughness: 0.9 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x2f7d44, roughness: 0.8 });
    for (let i = 0; i < 14; i++) {
      const ang = (i / 14) * Math.PI * 2 + 0.2;
      const rad = i % 2 === 0 ? 6.2 : 2.3;
      const tree = new THREE.Group();
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 0.85, 7), trunkMat);
      trunk.position.y = 0.42;
      const crown = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.9, 7), leafMat);
      crown.position.y = 1.05;
      tree.add(trunk, crown);
      tree.position.set(Math.cos(ang) * rad, 0.05, Math.sin(ang) * rad);
      scene.add(tree);
    }

    // Chapter Landmarks along the road
    const cropStalks: THREE.Mesh[] = [];
    const chapterAngles = JOURNEY_CHAPTERS.map((_, i) => (i / JOURNEY_CHAPTERS.length) * Math.PI * 2);

    JOURNEY_CHAPTERS.forEach((chap, idx) => {
      const ang = chapterAngles[idx];
      const lx = Math.cos(ang) * (ROAD_RADIUS + 1.35);
      const lz = Math.sin(ang) * (ROAD_RADIUS + 1.35);
      const grp = new THREE.Group();
      grp.position.set(lx, 0.05, lz);
      scene.add(grp);

      const pad = new THREE.Mesh(
        new THREE.CylinderGeometry(0.85, 0.95, 0.14, 18),
        new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.7 })
      );
      pad.position.y = 0.07;
      grp.add(pad);

      if (chap.id === 'smart-farm') {
        for (let r = -1; r <= 1; r++) {
          for (let c = -1; c <= 1; c++) {
            const crop = new THREE.Mesh(
              new THREE.ConeGeometry(0.09, 0.58, 5),
              new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.7 })
            );
            crop.position.set(c * 0.38, 0.4, r * 0.38);
            grp.add(crop);
            cropStalks.push(crop);
          }
        }
      } else {
        const bldg = new THREE.Mesh(
          new THREE.BoxGeometry(0.65, 1.25, 0.65),
          new THREE.MeshStandardMaterial({ color: chap.color, roughness: 0.4 })
        );
        bldg.position.y = 0.7;
        grp.add(bldg);
      }

      // Signature red location pin
      const pin = new THREE.Mesh(
        new THREE.SphereGeometry(0.2, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0xef4444 })
      );
      pin.position.y = 1.95;
      grp.add(pin);
    });

    // Rider
    const bike = createMotorcycleRider();
    scene.add(bike.root);

    let roadAngle = 0;
    let speed = 0;
    let pauseTimer = 0;
    let lastStopIdx = -1;

    const keysDown = new Set<string>();
    const onKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd', 'W', 'A', 'S', 'D', ' '].includes(e.key)) {
        keysDown.add(e.key.toLowerCase());
        if (e.key !== ' ') {
          autopilotRef.current = false;
          setAutopilot(false);
        }
      }
      if (e.key === 'r' || e.key === 'R') {
        roadAngle = 0;
        speed = 0;
      }
    };
    const onKeyUp = (e: KeyboardEvent) => keysDown.delete(e.key.toLowerCase());
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let animId = 0;
    let last = performance.now();
    let hudAccum = 0;

    const animate = (now: number) => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const t = now * 0.001;

      cropStalks.forEach((s, i) => {
        s.rotation.z = Math.sin(t * 2.2 + i) * 0.08;
      });

      if (targetChapterRef.current) {
        const idx = JOURNEY_CHAPTERS.findIndex((c) => c.id === targetChapterRef.current?.id);
        if (idx >= 0) {
          roadAngle = chapterAngles[idx];
          speed = 0;
          setActiveChapter(JOURNEY_CHAPTERS[idx]);
        }
        targetChapterRef.current = null;
      }

      if (autopilotRef.current) {
        if (pauseTimer > 0) {
          pauseTimer -= dt;
          speed = 0;
        } else {
          speed = 0.42;
          roadAngle = (roadAngle + speed * dt) % (Math.PI * 2);

          chapterAngles.forEach((ang, idx) => {
            if (Math.abs(roadAngle - ang) < 0.035 && lastStopIdx !== idx) {
              lastStopIdx = idx;
              pauseTimer = 2.2;
              setActiveChapter(JOURNEY_CHAPTERS[idx]);
            }
          });
        }
      } else {
        const accel = keysDown.has('w') || keysDown.has('arrowup') || keysDown.has('d') || keysDown.has('arrowright');
        const reverse = keysDown.has('s') || keysDown.has('arrowdown') || keysDown.has('a') || keysDown.has('arrowleft');
        const brake = keysDown.has(' ');

        if (brake) speed *= 0.85;
        else if (accel) speed = Math.min(0.85, speed + dt * 1.1);
        else if (reverse) speed = Math.max(-0.55, speed - dt * 1.0);
        else speed *= 0.94;

        roadAngle = (roadAngle + speed * dt + Math.PI * 2) % (Math.PI * 2);
      }

      const bx = Math.cos(roadAngle) * ROAD_RADIUS;
      const bz = Math.sin(roadAngle) * ROAD_RADIUS;
      bike.root.position.set(bx, 0.06, bz);
      bike.root.rotation.y = -roadAngle;
      bike.frontWheel.rotation.x += speed * dt * 8;
      bike.backWheel.rotation.x += speed * dt * 8;

      hudAccum += dt;
      if (hudAccum > 0.12) {
        hudAccum = 0;
        setSpeedKmh(Math.round(Math.abs(speed) * 65));

        if (!autopilotRef.current) {
          let nearestIdx = 0;
          let bestDiff = Infinity;
          chapterAngles.forEach((ang, idx) => {
            const diff = Math.abs(Math.atan2(Math.sin(roadAngle - ang), Math.cos(roadAngle - ang)));
            if (diff < bestDiff) {
              bestDiff = diff;
              nearestIdx = idx;
            }
          });
          setActiveChapter(JOURNEY_CHAPTERS[nearestIdx]);
        }
      }

      if (globeViewRef.current) {
        controls.target.lerp(new THREE.Vector3(0, 0.3, 0), 0.06);
        camera.position.lerp(new THREE.Vector3(0, 12.6, 16.5), 0.04);
      } else {
        controls.target.lerp(bike.root.position.clone().add(new THREE.Vector3(0, 0.9, 0)), 0.09);
      }

      controls.update();
      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('resize', onResize);
      controls.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) container.removeChild(renderer.domElement);
    };
  }, [theme]);

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 70, background: 'var(--bg-page)' }}>
      <div ref={mountRef} style={{ width: '100%', height: '100%' }} aria-label="World of Jayesh 3D Miniature Planet" />

      {/* Top-Left Red Pin Location Card */}
      <div
        className="editorial-surface"
        style={{
          position: 'absolute',
          top: '1rem',
          left: '1rem',
          padding: '0.7rem 1rem',
          borderRadius: '0.95rem',
          maxWidth: '330px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.78rem', fontWeight: 700, color: '#ef4444' }}>
          <MapPin size={14} /> {activeChapter.place} · {activeChapter.era}
        </div>
        <div style={{ fontWeight: 700, fontSize: '0.98rem', margin: '0.15rem 0' }}>{activeChapter.title}</div>
        <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.45 }}>
          {activeChapter.summary}
        </p>
      </div>

      {/* Top-Right Controls */}
      <div style={{ position: 'absolute', top: '1rem', right: '1rem', display: 'flex', gap: '0.5rem' }}>
        <button type="button" onClick={() => setDrawerOpen((v) => !v)} className="btn-outline" style={{ background: 'var(--bg-surface)' }}>
          The journey ↗
        </button>
        <button type="button" onClick={onExit} className="btn-ink">
          <ArrowLeft size={14} /> Portfolio
        </button>
      </div>

      {/* Journey Chapter Drawer */}
      {drawerOpen && (
        <aside
          className="editorial-surface"
          style={{
            position: 'absolute',
            top: '4.2rem',
            right: '1rem',
            width: 'min(340px, calc(100vw - 2rem))',
            maxHeight: '72vh',
            overflowY: 'auto',
            borderRadius: '1rem',
            padding: '1rem',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <strong style={{ fontSize: '0.95rem' }}>Places that shaped me.</strong>
            <button type="button" onClick={() => setDrawerOpen(false)} aria-label="Close drawer" style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
              <X size={16} />
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            {JOURNEY_CHAPTERS.map((chap) => {
              const active = chap.id === activeChapter.id;
              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => {
                    targetChapterRef.current = chap;
                    setAutopilot(false);
                    autopilotRef.current = false;
                  }}
                  style={{
                    textAlign: 'left',
                    padding: '0.6rem 0.75rem',
                    borderRadius: '0.65rem',
                    border: active ? `1.5px solid ${chap.color}` : '1px solid var(--border-subtle)',
                    background: active ? 'var(--bg-card-hover)' : 'var(--bg-card)',
                    color: 'var(--text-main)',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                    0{chap.step} · {chap.era}
                  </div>
                  <div style={{ fontSize: '0.86rem', fontWeight: 600 }}>{chap.title}</div>
                </button>
              );
            })}
          </div>
        </aside>
      )}

      {/* Bottom-Left Route Dial & km/h Speedometer */}
      <div
        className="editorial-surface"
        style={{
          position: 'absolute',
          bottom: '1rem',
          left: '1rem',
          padding: '0.52rem 0.95rem',
          borderRadius: '9999px',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.75rem',
          fontSize: '0.78rem',
        }}
      >
        <span
          style={{
            width: '30px',
            height: '30px',
            borderRadius: '9999px',
            background: 'var(--bg-inverse)',
            color: 'var(--text-inverse)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 700,
            fontSize: '0.75rem',
          }}
        >
          JP
        </span>
        <span style={{ fontFamily: 'var(--font-mono)' }}>
          <strong>{speedKmh}</strong> km/h
        </span>
        <span style={{ color: 'var(--text-muted)' }}>W / S to drive · Space brake · R reset</span>
      </div>

      {/* Bottom-Right Controls */}
      <div style={{ position: 'absolute', bottom: '1rem', right: '1rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        <button type="button" onClick={() => setAutopilot((v) => !v)} className="btn-outline" style={{ background: 'var(--bg-surface)' }}>
          {autopilot ? <Pause size={14} /> : <Play size={14} />}
          {autopilot ? 'Autopilot On' : 'Autopilot'}
        </button>
        <button type="button" onClick={() => setGlobeView((v) => !v)} className="btn-outline" style={{ background: 'var(--bg-surface)' }}>
          {globeView ? <Navigation size={14} /> : <Globe size={14} />}
          {globeView ? 'Back to the road' : 'Globe view'}
        </button>
      </div>

      {/* Entry Mode Picker */}
      {!entryChosen && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(10, 12, 14, 0.55)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.25rem',
            zIndex: 80,
          }}
        >
          <div
            className="editorial-surface"
            style={{
              maxWidth: '460px',
              width: '100%',
              borderRadius: '1.25rem',
              padding: '1.6rem',
              border: '1px solid var(--border-strong)',
            }}
          >
            <span className="tag-rect" style={{ marginBottom: '0.75rem' }}>
              <Compass size={13} /> World of Jayesh · 3D Planet
            </span>
            <h2 style={{ margin: '0 0 0.45rem', fontSize: '1.5rem' }}>How would you like to explore?</h2>
            <p style={{ margin: '0 0 1.25rem', fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
              Ride across my 3D miniature globe visiting Nashik roots, Smart Farming fields, MES IMCC Pune, and ZuiGo AI Lab.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <button
                type="button"
                className="btn-outline"
                onClick={() => {
                  setAutopilot(false);
                  autopilotRef.current = false;
                  setEntryChosen(true);
                }}
              >
                Drive by yourself
              </button>
              <button
                type="button"
                className="btn-ink"
                onClick={() => {
                  setAutopilot(true);
                  autopilotRef.current = true;
                  setEntryChosen(true);
                }}
              >
                Autopilot
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
