import React, { useEffect, useState } from 'react';
import { Check, Play, Workflow } from 'lucide-react';

interface PipelineOption {
  id: string;
  name: string;
  roi: string;
  steps: { title: string; detail: string; duration: string }[];
}

const PIPELINES: PipelineOption[] = [
  {
    id: 'erp-sync',
    name: 'ERP / SAP Import & Reconciliation',
    roi: '~60 hrs/mo saved → 10 mins automated',
    steps: [
      { title: '1. Ingest Batch Files', detail: 'Poll ERP dropzone & validate schema headers', duration: '0.4s' },
      { title: '2. Compare & Flag Diffs', detail: 'Cross-check 12,480 ledger rows against master DB', duration: '1.1s' },
      { title: '3. Auto-Patch & Notify', detail: 'Export clean import & push Slack/Discord summary', duration: '0.3s' },
    ],
  },
  {
    id: 'content-bot',
    name: 'Media & Analytics Automation',
    roi: '100% hands-free daily publishing',
    steps: [
      { title: '1. Trend Scrape (Playwright)', detail: 'Collect niche signals & filter duplicates in SQLite', duration: '1.4s' },
      { title: '2. AI Script & Voiceover', detail: 'Generate script via LLM + synthesize Edge TTS audio', duration: '1.9s' },
      { title: '3. Render & Feedback Loop', detail: 'Compile MP4 via FFmpeg & sync analytics metrics', duration: '2.2s' },
    ],
  },
  {
    id: 'client-ops',
    name: 'Invoice & Due-Reminder Pipeline',
    roi: 'Zero missed follow-ups',
    steps: [
      { title: '1. Parse New Orders', detail: 'Extract client terms & due dates automatically', duration: '0.5s' },
      { title: '2. Schedule Triggers', detail: 'Queue reminder messages before invoice SLA', duration: '0.4s' },
      { title: '3. Dispatch & Log', detail: 'Send WhatsApp/Email alert & mark reconciled', duration: '0.6s' },
    ],
  },
];

export const IndustryAutomationDemo: React.FC = () => {
  const [selectedId, setSelectedId] = useState(PIPELINES[0].id);
  const [activeStep, setActiveStep] = useState<number>(2);
  const [running, setRunning] = useState(false);

  const pipeline = PIPELINES.find((p) => p.id === selectedId) ?? PIPELINES[0];

  useEffect(() => {
    if (!running) return;
    setActiveStep(0);
    const t1 = window.setTimeout(() => setActiveStep(1), 550);
    const t2 = window.setTimeout(() => {
      setActiveStep(2);
      setRunning(false);
    }, 1150);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [running]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.6rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
          {PIPELINES.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setSelectedId(p.id);
                setRunning(false);
                setActiveStep(2);
              }}
              className={selectedId === p.id ? 'tag-rect tag-rect-inverted' : 'tag-rect'}
              style={{ cursor: 'pointer' }}
            >
              <Workflow size={12} /> {p.name}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setRunning(true)}
          className="btn-ink"
          style={{ padding: '0.45rem 0.9rem', fontSize: '0.8rem' }}
        >
          <Play size={13} /> {running ? 'Running Pipeline...' : 'Trigger Live Run'}
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.85rem' }}>
        {pipeline.steps.map((step, idx) => {
          const done = !running ? idx <= activeStep : idx < activeStep;
          const current = running && idx === activeStep;
          return (
            <div
              key={step.title}
              style={{
                padding: '1rem',
                borderRadius: '0.85rem',
                background: 'var(--bg-card)',
                border: current ? '1.5px solid var(--accent-tech)' : '1px solid var(--border-strong)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: done ? 'var(--accent-farm)' : 'var(--accent-tech)' }}>
                  {current ? '● EXECUTING' : done ? '✓ COMPLETED' : '○ QUEUED'}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                  {step.duration}
                </span>
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.94rem', marginBottom: '0.3rem' }}>{step.title}</div>
              <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>{step.detail}</p>
            </div>
          );
        })}
      </div>

      <div className="tag-rect" style={{ alignSelf: 'flex-start', fontSize: '0.76rem' }}>
        <Check size={12} color="var(--accent-farm)" /> Impact: <strong>{pipeline.roi}</strong>
      </div>
    </div>
  );
};
