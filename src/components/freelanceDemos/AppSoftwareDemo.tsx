import React, { useState } from 'react';
import { Play, Server, Smartphone } from 'lucide-react';

type StackTab = 'saas' | 'mobile' | 'api';

const STACK_PROFILES: Record<
  StackTab,
  {
    title: string;
    stack: string[];
    endpoint: string;
    latencyMs: number;
    sampleResponse: string;
    metrics: [string, string][];
  }
> = {
  saas: {
    title: 'Full-Stack Web SaaS (React + FastAPI + Redis)',
    stack: ['React 19', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker'],
    endpoint: 'POST /api/v1/workspaces/audit',
    latencyMs: 42,
    sampleResponse: `{
  "status": "ok",
  "tenant": "acme-enterprise",
  "cached": true,
  "workersActive": 4,
  "p95LatencyMs": 42
}`,
    metrics: [
      ['Uptime Target', '99.95%'],
      ['Auth', 'JWT + RBAC'],
      ['Test Suite', 'pytest + CI'],
    ],
  },
  mobile: {
    title: 'Cross-Platform Mobile (React Native Expo / Capacitor)',
    stack: ['React Native', 'Expo Go', 'Capacitor Android', 'QR Scanner', 'Offline Sync'],
    endpoint: 'POST /api/v1/attendance/qr-checkin',
    latencyMs: 68,
    sampleResponse: `{
  "checkedIn": true,
  "device": "Android / iOS",
  "offlineQueued": false,
  "geoVerified": true
}`,
    metrics: [
      ['Platforms', 'iOS + Android'],
      ['Offline Mode', 'Local Queue'],
      ['Build', 'EAS / APK'],
    ],
  },
  api: {
    title: 'Enterprise Data Sync & SAP Comparison API',
    stack: ['Python', 'FastAPI', 'Pydantic', 'Pandas', 'SAP Import Diff'],
    endpoint: 'POST /api/v1/erp/sap-compare',
    latencyMs: 115,
    sampleResponse: `{
  "recordsCompared": 12480,
  "mismatchesFound": 3,
  "integrityScore": "99.98%",
  "exportFormat": "CSV / XLSX"
}`,
    metrics: [
      ['Validation', 'Strict Schema'],
      ['Throughput', '10k rows/s'],
      ['Audit Trail', 'Immutable'],
    ],
  },
};

export const AppSoftwareDemo: React.FC = () => {
  const [tab, setTab] = useState<StackTab>('saas');
  const [responseOut, setResponseOut] = useState<string>(STACK_PROFILES.saas.sampleResponse);
  const [lastCallMs, setLastCallMs] = useState<number>(STACK_PROFILES.saas.latencyMs);

  const profile = STACK_PROFILES[tab];

  const switchTab = (next: StackTab) => {
    setTab(next);
    setResponseOut(STACK_PROFILES[next].sampleResponse);
    setLastCallMs(STACK_PROFILES[next].latencyMs);
  };

  const simulateCall = () => {
    const jitter = Math.floor(Math.random() * 14) - 5;
    setLastCallMs(Math.max(18, profile.latencyMs + jitter));
    setResponseOut(profile.sampleResponse);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        <button
          type="button"
          onClick={() => switchTab('saas')}
          className={tab === 'saas' ? 'tag-rect tag-rect-inverted' : 'tag-rect'}
          style={{ cursor: 'pointer' }}
        >
          <Server size={12} /> Web SaaS Architecture
        </button>
        <button
          type="button"
          onClick={() => switchTab('mobile')}
          className={tab === 'mobile' ? 'tag-rect tag-rect-inverted' : 'tag-rect'}
          style={{ cursor: 'pointer' }}
        >
          <Smartphone size={12} /> Mobile App (Expo / Android)
        </button>
        <button
          type="button"
          onClick={() => switchTab('api')}
          className={tab === 'api' ? 'tag-rect tag-rect-inverted' : 'tag-rect'}
          style={{ cursor: 'pointer' }}
        >
          Enterprise Data &amp; SAP Sync
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.1rem' }}>
        <div
          style={{
            padding: '1.1rem',
            borderRadius: '0.9rem',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-strong)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '0.9rem',
          }}
        >
          <div>
            <h4 style={{ margin: '0 0 0.6rem', fontSize: '1.05rem' }}>{profile.title}</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1rem' }}>
              {profile.stack.map((tech) => (
                <span key={tech} className="tag-rect" style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)' }}>
                  {tech}
                </span>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
              {profile.metrics.map(([k, v]) => (
                <div
                  key={k}
                  style={{
                    padding: '0.55rem',
                    borderRadius: '0.55rem',
                    background: 'var(--bg-page)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{k}</div>
                  <div style={{ fontSize: '0.84rem', fontWeight: 700 }}>{v}</div>
                </div>
              ))}
            </div>
          </div>

          <button type="button" onClick={simulateCall} className="btn-ink" style={{ padding: '0.5rem 0.9rem', fontSize: '0.8rem' }}>
            <Play size={13} /> Test Endpoint ({profile.endpoint})
          </button>
        </div>

        <div
          style={{
            padding: '1rem',
            borderRadius: '0.9rem',
            background: '#111312',
            color: '#e2e8f0',
            border: '1px solid var(--border-strong)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#94a3b8', marginBottom: '0.5rem' }}>
            <span>{profile.endpoint}</span>
            <span style={{ color: '#34d399' }}>200 OK · {lastCallMs}ms</span>
          </div>
          <pre style={{ margin: 0, fontSize: '0.78rem', lineHeight: 1.55, color: '#a7f3d0', overflowX: 'auto' }}>
            {responseOut}
          </pre>
        </div>
      </div>
    </div>
  );
};
