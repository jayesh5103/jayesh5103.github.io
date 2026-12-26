import React, { useEffect, useRef, useState } from 'react';
import { FAQ_ITEMS, FOLDER_PROJECTS, PROFILE, SKILL_COLUMNS, TIMELINE_NODES } from '../data/portfolioData';
import { ArrowUp, MessageSquare, X } from 'lucide-react';

interface ChatMsg {
  sender: 'ai' | 'user';
  text: string;
}

function answerFromPortfolio(query: string): string {
  const q = query.toLowerCase();
  if (/project|echo|rankengine|docgen|code\s*review|repo|build|built/.test(q)) {
    const matched = FOLDER_PROJECTS.find(
      (p) => q.includes(p.id.replace(/-/g, ' ')) || q.includes(p.title.toLowerCase()) || q.includes(p.id)
    );
    if (matched) {
      return `${matched.title} (${matched.subtitle}): ${matched.summary} Stack: ${matched.stack.join(', ')}. GitHub: ${matched.githubUrl}`;
    }
    const list = FOLDER_PROJECTS.map((p) => `• ${p.title} — ${p.subtitle}`).join('\n');
    return `Jayesh's featured projects include:\n${list}\nAsk about any project by name for architecture details.`;
  }
  if (/skill|stack|tech|python|typescript|react|fastapi|ai|rag|cv|vision/.test(q)) {
    const summary = SKILL_COLUMNS.map((c) => `${c.title}: ${c.items.map((i) => i.label).join(', ')}`).join(' | ');
    return `Core stack — ${summary}`;
  }
  if (/exp|work|job|intern|zuigo|hummingbyte|edu|mca|college|background/.test(q)) {
    const timeline = TIMELINE_NODES.slice(0, 4)
      .map((t) => `${t.title} @ ${t.org} (${t.period})`)
      .join('; ');
    return `${PROFILE.name} is ${PROFILE.role} and pursuing ${PROFILE.education}. Timeline: ${timeline}.`;
  }
  if (/contact|email|hire|reach|linkedin|github|freelance/.test(q)) {
    return `You can reach ${PROFILE.name} at ${PROFILE.email}, on LinkedIn (${PROFILE.linkedin}), or inspect his code on GitHub (${PROFILE.github}).`;
  }
  if (/farm|agri/.test(q)) {
    return FAQ_ITEMS[2]?.answer ?? `${PROFILE.name} builds precision farming & smart agriculture telemetry tools.`;
  }
  return `${PROFILE.name} (${PROFILE.role}, ${PROFILE.education}) builds AI agents, RAG systems, and full-stack web/mobile apps. Featured projects: ${FOLDER_PROJECTS.map((p) => p.title).join(', ')}. Reach him at ${PROFILE.email}.`;
}

export const AskJayeshAI: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (open && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  if (!visible && !open) return null;

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;

    const nextHistory = [...messages, { sender: 'user' as const, text: trimmed }];
    setMessages(nextHistory);
    setInput('');

    const apiEndpoint = import.meta.env.VITE_CHAT_API_URL as string | undefined;
    if (!apiEndpoint) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: answerFromPortfolio(trimmed),
        },
      ]);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(apiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed, history: nextHistory }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as { reply?: string; answer?: string; message?: string };
      const reply = data.reply || data.answer || data.message || `Please reach out to ${PROFILE.email} for details.`;
      setMessages((prev) => [...prev, { sender: 'ai', text: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: `Could not reach the AI service right now. You can contact Jayesh directly at ${PROFILE.email}.`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: 'fixed', bottom: '1.2rem', right: '1.2rem', zIndex: 60 }}>
      {open ? (
        <div
          className="editorial-surface"
          role="dialog"
          aria-label="Jayesh's AI Assistant"
          style={{
            width: 'min(360px, calc(100vw - 2rem))',
            borderRadius: '1.25rem',
            border: '1px solid var(--border-strong)',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.22)',
            background: 'var(--bg-page)',
            overflow: 'hidden',
          }}
        >
          {/* Header matching reference modal */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.9rem 1rem',
              borderBottom: '1px solid var(--border-subtle)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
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
                  fontSize: '0.78rem',
                  fontWeight: 700,
                }}
              >
                J.
              </span>
              <div>
                <div style={{ fontSize: '0.86rem', fontWeight: 700 }}>Jayesh&apos;s AI Assistant</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Projects, skills &amp; experience</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close AI Assistant"
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
              }}
            >
              <X size={16} />
            </button>
          </div>

          {/* Conversation Body (clean empty state with zero pre-written questions) */}
          <div
            ref={scrollContainerRef}
            style={{
              minHeight: '210px',
              maxHeight: '260px',
              overflowY: 'auto',
              padding: '1rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: messages.length === 0 ? 'center' : 'flex-start',
              gap: '0.65rem',
            }}
          >
            {messages.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '1rem 0.5rem' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    margin: '0 auto 0.65rem',
                    borderRadius: '9999px',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-subtle)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                  }}
                >
                  J.
                </div>
                <div style={{ fontWeight: 600, fontSize: '0.94rem', marginBottom: '0.25rem' }}>
                  Get to know Jayesh&apos;s work.
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Ask anything about his engineering experience, projects, or availability.
                </div>
              </div>
            ) : (
              messages.map((m, i) => (
                <div
                  key={i}
                  style={{
                    alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
                    maxWidth: '86%',
                    padding: '0.58rem 0.82rem',
                    borderRadius: '0.9rem',
                    fontSize: '0.82rem',
                    lineHeight: 1.5,
                    background: m.sender === 'user' ? 'var(--bg-inverse)' : 'var(--bg-card)',
                    color: m.sender === 'user' ? 'var(--text-inverse)' : 'var(--text-main)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  {m.text}
                </div>
              ))
            )}
            {loading && (
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                Thinking...
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage(input);
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.65rem 0.75rem 0.45rem',
              borderTop: '1px solid var(--border-subtle)',
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Jayesh…"
              aria-label="Ask about Jayesh"
              style={{
                flex: 1,
                border: '1px solid var(--border-subtle)',
                borderRadius: '9999px',
                padding: '0.5rem 0.9rem',
                background: 'var(--bg-card)',
                color: 'var(--text-main)',
                fontSize: '0.82rem',
              }}
            />
            <button
              type="submit"
              aria-label="Send message"
              className="btn-ink"
              style={{ padding: 0, width: '34px', height: '34px', flexShrink: 0 }}
            >
              <ArrowUp size={15} />
            </button>
          </form>

          <div
            style={{
              textAlign: 'center',
              fontSize: '0.68rem',
              color: 'var(--text-muted)',
              padding: '0.25rem 0.75rem 0.65rem',
            }}
          >
            AI can make mistakes. Confirm details with Jayesh.
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="btn-ink"
          style={{
            padding: '0.68rem 1.05rem',
            boxShadow: '0 10px 28px rgba(0, 0, 0, 0.22)',
          }}
        >
          Ask AI <MessageSquare size={14} />
        </button>
      )}
    </div>
  );
};
