import React, { useState } from 'react';
import { Database, FileText, Search } from 'lucide-react';

type RagRoute = 'unstructured' | 'structured';

const RAG_ROUTES: Record<
  RagRoute,
  {
    label: string;
    pipeline: string;
    query: string;
    chunks: { source: string; score: string; snippet: string }[];
    answer: string;
  }
> = {
  unstructured: {
    label: 'PDF / Docs -> Vector DB + Hybrid RAG',
    pipeline: 'Query -> Hybrid Embedding + BM25 -> Top-K Rerank -> Cited LLM Answer',
    query: 'What are the compliance terms and SLA response times in our vendor contract?',
    chunks: [
      {
        source: 'Vendor_MSA_2026.pdf (p. 12)',
        score: '0.94',
        snippet: 'Critical production incidents carry a 15-minute acknowledgment SLA and 4-hour remediation target.',
      },
      {
        source: 'Security_Addendum.pdf (p. 4)',
        score: '0.89',
        snippet: 'All PII payloads must remain encrypted at rest (AES-256) and in transit (TLS 1.3).',
      },
    ],
    answer:
      'According to Vendor_MSA_2026.pdf (p. 12) and Security_Addendum.pdf (p. 4), critical incidents require a 15-minute acknowledgment and 4-hour remediation SLA, with AES-256 + TLS 1.3 encryption enforced.',
  },
  structured: {
    label: 'CSV / ERP -> Pandas / SQL Deterministic Route',
    pipeline: 'Query -> Intent Router -> Safe Pandas/SQL Aggregation -> Verified Numeric Output',
    query: 'Compare Q3 regional crop-sensor deployments and average uptime.',
    chunks: [
      {
        source: 'deployments_q3.csv (4,210 rows)',
        score: '1.00',
        snippet: 'df.groupby("region").agg(nodes=("id","count"), uptime=("uptime_pct","mean"))',
      },
      {
        source: 'telemetry_summary_view',
        score: '1.00',
        snippet: 'Nashik: 1,420 nodes (99.4% uptime) | Pune: 1,890 nodes (99.7% uptime) | Satara: 900 nodes (99.1%)',
      },
    ],
    answer:
      'Deterministic query across deployments_q3.csv (4,210 rows): Pune leads with 1,890 active nodes (99.7% uptime), followed by Nashik with 1,420 nodes (99.4%) and Satara with 900 nodes (99.1%).',
  },
};

export const RagKnowledgeDemo: React.FC = () => {
  const [route, setRoute] = useState<RagRoute>('unstructured');
  const current = RAG_ROUTES[route];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        <button
          type="button"
          onClick={() => setRoute('unstructured')}
          className={route === 'unstructured' ? 'tag-rect tag-rect-inverted' : 'tag-rect'}
          style={{ cursor: 'pointer' }}
        >
          <FileText size={12} /> {RAG_ROUTES.unstructured.label}
        </button>
        <button
          type="button"
          onClick={() => setRoute('structured')}
          className={route === 'structured' ? 'tag-rect tag-rect-inverted' : 'tag-rect'}
          style={{ cursor: 'pointer' }}
        >
          <Database size={12} /> {RAG_ROUTES.structured.label}
        </button>
      </div>

      <div
        style={{
          padding: '0.75rem 0.95rem',
          borderRadius: '0.75rem',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.75rem',
          color: 'var(--accent-tech)',
        }}
      >
        ROUTE: {current.pipeline}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)' }}>
            <Search size={12} style={{ verticalAlign: 'middle' }} /> Retrieved Grounded Evidence
          </div>
          {current.chunks.map((c) => (
            <div
              key={c.source}
              style={{
                padding: '0.75rem',
                borderRadius: '0.75rem',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', fontFamily: 'var(--font-mono)', marginBottom: '0.3rem' }}>
                <span style={{ color: 'var(--accent-tech)' }}>{c.source}</span>
                <span style={{ color: 'var(--accent-farm)' }}>score {c.score}</span>
              </div>
              <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.5 }}>{c.snippet}</p>
            </div>
          ))}
        </div>

        <div
          style={{
            padding: '1rem',
            borderRadius: '0.85rem',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-strong)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '0.75rem',
          }}
        >
          <div>
            <div style={{ fontSize: '0.76rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
              USER QUERY
            </div>
            <p style={{ margin: '0 0 0.85rem', fontWeight: 600, fontSize: '0.88rem' }}>{current.query}</p>
            <div style={{ fontSize: '0.76rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-farm)', marginBottom: '0.35rem' }}>
              GROUNDED SYNTHESIS (ZERO HALLUCINATION)
            </div>
            <p style={{ margin: 0, fontSize: '0.86rem', lineHeight: 1.6 }}>{current.answer}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
