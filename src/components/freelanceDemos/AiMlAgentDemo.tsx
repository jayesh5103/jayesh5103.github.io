import React, { useState } from 'react';
import { Bot, Play } from 'lucide-react';

interface AgentScenario {
  id: string;
  title: string;
  prompt: string;
  trace: string[];
}

const SCENARIOS: AgentScenario[] = [
  {
    id: 'docgen',
    title: 'Autonomous Proposal Agent (docgen-agent)',
    prompt: 'Draft a Q1 SaaS migration proposal with timeline, risks & architecture.',
    trace: [
      '[PLAN] Decomposed into 3 subtasks: Scope Matrix -> Risk Audit -> DOCX Renderer',
      '[TOOL] python_calc.estimate_milestones({ sprints: 3, services: ["API", "Web"] }) -> { weeks: 4 }',
      '[REFLECT] Self-review check #1: Added rollback & zero-downtime DNS cutover checklist.',
      '[OUTPUT] Rendered formatted proposal_q1.docx (14 sections, verified schema).',
    ],
  },
  {
    id: 'agritech-ml',
    title: 'Smart Farm Yield & Irrigation ML',
    prompt: 'Predict irrigation schedule for 3 Maharashtra plots (Sugarcane, Onion, Soybean).',
    trace: [
      '[INGEST] Soil sensors: Sugarcane 34% | Onion 62% | Soybean 29% | Temp 33°C',
      '[ML_MODEL] Evapotranspiration penalty applied -> effective moisture computed',
      '[DECISION] Sugarcane: IRRIGATE 11 L/m² | Onion: HOLD | Soybean: IRRIGATE 19 L/m²',
      '[DISPATCH] Drip valve schedule queued for 05:30 AM cycle.',
    ],
  },
  {
    id: 'code-review',
    title: 'Explanation-First AI Code Reviewer',
    prompt: 'Review FastAPI endpoint for SQL injection, typing, and fallback safety.',
    trace: [
      '[CACHE] MD5 hash miss -> querying local PEP 8 & OWASP TF-IDF index',
      '[LLM] Groq Llama 3.3 70B identified raw f-string SQL interpolation on line 24',
      '[FALLBACK_GUARD] Verified Pylint score 9.4/10 and parameterized query patch',
      '[OUTPUT] Returned beginner-friendly diff explanation + Discord alert dispatched.',
    ],
  },
];

export const AiMlAgentDemo: React.FC = () => {
  const [selectedId, setSelectedId] = useState(SCENARIOS[0].id);
  const [visibleLines, setVisibleLines] = useState(4);

  const scenario = SCENARIOS.find((s) => s.id === selectedId) ?? SCENARIOS[0];

  const runTrace = (nextId?: string) => {
    if (nextId) setSelectedId(nextId);
    setVisibleLines(1);
    window.setTimeout(() => setVisibleLines(2), 320);
    window.setTimeout(() => setVisibleLines(3), 650);
    window.setTimeout(() => setVisibleLines(4), 980);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.6rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
          {SCENARIOS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => runTrace(s.id)}
              className={selectedId === s.id ? 'tag-rect tag-rect-inverted' : 'tag-rect'}
              style={{ cursor: 'pointer' }}
            >
              <Bot size={12} /> {s.title}
            </button>
          ))}
        </div>

        <button type="button" onClick={() => runTrace()} className="btn-ink" style={{ padding: '0.45rem 0.9rem', fontSize: '0.8rem' }}>
          <Play size={13} /> Run Agent Trace
        </button>
      </div>

      <div
        style={{
          padding: '1.05rem',
          borderRadius: '0.9rem',
          background: '#111312',
          color: '#e2e8f0',
          border: '1px solid var(--border-strong)',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.78rem',
          lineHeight: 1.65,
        }}
      >
        <div style={{ color: '#94a3b8', marginBottom: '0.6rem' }}>
          <strong style={{ color: '#67e8f9' }}>PROMPT &gt;</strong> {scenario.prompt}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          {scenario.trace.slice(0, visibleLines).map((line) => (
            <div key={line} style={{ color: line.startsWith('[OUTPUT]') || line.startsWith('[DISPATCH]') ? '#6ee7b7' : '#e2e8f0' }}>
              {line}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
