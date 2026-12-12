import React, { useState } from 'react';
import { CheckCircle, Eye, ScanLine } from 'lucide-react';

interface CvSample {
  id: 'plate' | 'timber' | 'agritech';
  label: string;
  boxLabel: string;
  confidence: string;
  status: string;
  box: { x: number; y: number; w: number; h: number };
  extracted: Record<string, string>;
}

const CV_SAMPLES: CvSample[] = [
  {
    id: 'plate',
    label: 'Vehicle License Plate OCR',
    boxLabel: 'PLATE_ROI · 98.4%',
    confidence: '98.4%',
    status: 'MATCHED & LOGGED',
    box: { x: 95, y: 122, w: 150, h: 46 },
    extracted: {
      region: 'Thailand / Regional Format',
      plateText: 'กก 5103 กรุงเทพมหานคร',
      vehicleClass: 'Commercial Transport',
      gateAction: 'ALLOW_ENTRY',
    },
  },
  {
    id: 'timber',
    label: 'Legal Timber Document AI',
    boxLabel: 'STAMP_&_PERMIT · 96.8%',
    confidence: '96.8%',
    status: 'LEGALLY VERIFIED',
    box: { x: 64, y: 52, w: 212, h: 118 },
    extracted: {
      species: 'Yangna & Eucalyptus',
      permitSeal: 'Official Forestry Seal Detected',
      signatureMatch: 'Verified (0.94)',
      complianceStatus: 'APPROVED',
    },
  },
  {
    id: 'agritech',
    label: 'Crop Canopy & Leaf Inspection',
    boxLabel: 'LEAF_HEALTH · 97.1%',
    confidence: '97.1%',
    status: 'HEALTHY CANOPY',
    box: { x: 85, y: 66, w: 170, h: 110 },
    extracted: {
      ndviEstimate: '0.84 (High Vigor)',
      moistureStress: 'Low (Optimal)',
      pestRisk: 'None Detected',
      recommendation: 'Hold Irrigation 24h',
    },
  },
];

export const ComputerVisionDemo: React.FC = () => {
  const [selected, setSelected] = useState<CvSample['id']>('plate');
  const [showOverlay, setShowOverlay] = useState(true);

  const sample = CV_SAMPLES.find((s) => s.id === selected) ?? CV_SAMPLES[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.6rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
          {CV_SAMPLES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSelected(s.id)}
              className={selected === s.id ? 'tag-rect tag-rect-inverted' : 'tag-rect'}
              style={{ cursor: 'pointer' }}
            >
              <ScanLine size={12} /> {s.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setShowOverlay((v) => !v)}
          className="btn-outline"
          style={{ padding: '0.4rem 0.8rem', fontSize: '0.78rem' }}
        >
          <Eye size={13} /> {showOverlay ? 'Hide Detections' : 'Show Detections'}
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '1.1rem' }}>
        {/* Annotated CV Viewport */}
        <div
          style={{
            borderRadius: '0.9rem',
            background: '#111413',
            border: '1px solid var(--border-strong)',
            padding: '0.9rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg viewBox="0 0 340 220" style={{ width: '100%', maxWidth: '340px', height: '220px' }} aria-label={sample.label}>
            {/* Subtle camera grid */}
            <rect width="340" height="220" rx="10" fill="#181c1a" stroke="#2d3330" />
            {sample.id === 'plate' && (
              <g>
                <rect x="65" y="46" width="210" height="145" rx="16" fill="#272c2a" stroke="#475569" strokeWidth="2" />
                <rect x="102" y="128" width="136" height="34" rx="4" fill="#f8fafc" stroke="#1e293b" strokeWidth="2" />
                <text x="170" y="150" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="700" fontFamily="monospace">
                  TH · 5103
                </text>
              </g>
            )}
            {sample.id === 'timber' && (
              <g>
                <rect x="75" y="28" width="190" height="164" rx="6" fill="#f4f1ea" stroke="#94a3b8" />
                <line x1="95" y1="62" x2="240" y2="62" stroke="#334155" strokeWidth="3" />
                <line x1="95" y1="84" x2="220" y2="84" stroke="#64748b" strokeWidth="2" />
                <line x1="95" y1="102" x2="210" y2="102" stroke="#64748b" strokeWidth="2" />
                <circle cx="220" cy="142" r="20" fill="none" stroke="#15803d" strokeWidth="2.5" strokeDasharray="3 2" />
                <text x="220" y="146" textAnchor="middle" fill="#15803d" fontSize="8" fontWeight="700">
                  VERIFIED
                </text>
              </g>
            )}
            {sample.id === 'agritech' && (
              <g>
                <ellipse cx="170" cy="122" rx="74" ry="48" fill="#166534" stroke="#22c55e" strokeWidth="2" />
                <path d="M 105 122 Q 170 95 235 122" fill="none" stroke="#86efac" strokeWidth="2" />
                <circle cx="145" cy="112" r="6" fill="#34d399" />
                <circle cx="196" cy="130" r="6" fill="#34d399" />
              </g>
            )}

            {showOverlay && (
              <g>
                <rect
                  x={sample.box.x}
                  y={sample.box.y}
                  width={sample.box.w}
                  height={sample.box.h}
                  fill="rgba(34, 211, 238, 0.1)"
                  stroke="#22d3ee"
                  strokeWidth="2"
                  strokeDasharray="6 3"
                />
                <rect x={sample.box.x} y={sample.box.y - 18} width="142" height="18" rx="3" fill="#22d3ee" />
                <text x={sample.box.x + 6} y={sample.box.y - 5} fill="#041218" fontSize="10" fontWeight="700" fontFamily="monospace">
                  {sample.boxLabel}
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* Extracted Structured Output */}
        <div
          style={{
            padding: '1.1rem',
            borderRadius: '0.9rem',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-strong)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '0.8rem',
          }}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>Structured Extraction</span>
              <span className="tag-rect" style={{ fontSize: '0.72rem', color: 'var(--accent-farm)' }}>
                <CheckCircle size={12} /> {sample.status}
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              {Object.entries(sample.extracted).map(([k, v]) => (
                <div
                  key={k}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    padding: '0.48rem 0.65rem',
                    borderRadius: '0.45rem',
                    background: 'var(--bg-page)',
                    border: '1px solid var(--border-subtle)',
                    fontSize: '0.78rem',
                  }}
                >
                  <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>{k}</span>
                  <strong style={{ textAlign: 'right' }}>{v}</strong>
                </div>
              ))}
            </div>
          </div>

          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.73rem', color: 'var(--text-muted)' }}>
            Model Confidence: {sample.confidence} · Multi-frame verification ready
          </div>
        </div>
      </div>
    </div>
  );
};
