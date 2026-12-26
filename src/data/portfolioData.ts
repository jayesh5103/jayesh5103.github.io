export interface FolderProject {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  tint: string;
  role: string;
  stack: string[];
  summary: string;
  challenge: string;
  approach: string[];
  impact: string;
  githubUrl?: string;
  liveUrl?: string;
  architectureModes?: {
    label: string;
    route: string;
    detail: string;
  }[];
}

export interface JourneyChapter {
  id: string;
  step: number;
  title: string;
  place: string;
  era: string;
  summary: string;
  x: number;
  z: number;
  color: string;
}

export type FreelanceDemoId =
  | 'web-3d-seo'
  | 'app-software'
  | 'industry-automation'
  | 'computer-vision'
  | 'ai-ml-agents'
  | 'rag-systems';

export interface FlipDeckCard {
  id: FreelanceDemoId;
  category: string;
  title: string;
  tagline: string;
  deliverables: string[];
  timeline: string;
  bgLight: string;
  bgDark: string;
}

export interface CodeSnippetPreset {
  id: string;
  title: string;
  domain: string;
  description: string;
  code: string;
}

export interface TimelineNode {
  id: string;
  title: string;
  org: string;
  period: string;
  detail: string;
  current?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const PROFILE = {
  name: 'Jayesh Patil',
  shortName: 'Jayesh',
  handle: 'jayesh5103',
  role: 'Associate AI Engineer Intern @ ZuiGo Pvt Ltd',
  companyUrl: 'https://zuigo.ai/',
  education: 'MCA @ MES IMCC, Pune',
  priorEducation: 'B.C.A. (Science) @ S.V.K.T College, Nashik',
  priorRole: 'Software Developer @ Hummingbyte Pvt Ltd',
  location: 'Pune, Maharashtra, India',
  email: 'jayeshkaklij5103@gmail.com',
  github: 'https://github.com/jayesh5103',
  linkedin: 'https://www.linkedin.com/in/jayesh-patil-aa6a71338',
  languages: ['English', 'Hindi', 'Marathi'],
};

export const SKILL_COLUMNS = [
  {
    title: 'AI, Agents & Vision',
    offsetTop: 0,
    items: [
      { label: 'LLM Agents', core: true },
      { label: 'RAG Pipelines', core: true },
      { label: 'Computer Vision', core: true },
      { label: 'OCR Verification', core: false },
      { label: 'Groq / Gemini APIs', core: false },
      { label: 'Prompt Engineering', core: false },
      { label: 'TF-IDF Retrieval', core: false },
      { label: 'Multi-Round Reflection', core: false },
    ],
  },
  {
    title: 'Languages & Full-Stack',
    offsetTop: 38,
    items: [
      { label: 'Python', core: true },
      { label: 'TypeScript', core: true },
      { label: 'FastAPI', core: true },
      { label: 'React & Three.js', core: true },
      { label: 'Node.js / Express', core: false },
      { label: 'React Native (Expo)', core: false },
      { label: 'Capacitor Android', core: false },
      { label: 'Java & HTML/CSS', core: false },
    ],
  },
  {
    title: 'Agritech, Cloud & Growth',
    offsetTop: 76,
    items: [
      { label: 'Smart Agriculture', core: true },
      { label: 'SEO / AEO / GEO', core: true },
      { label: 'MongoDB & Redis', core: false },
      { label: 'Docker & GitHub Actions', core: false },
      { label: 'Playwright & pytest', core: false },
      { label: 'WCAG Accessibility', core: false },
      { label: 'SAP Import Testing', core: false },
      { label: 'Figma & FFmpeg', core: false },
    ],
  },
];

export const FOLDER_PROJECTS: FolderProject[] = [
  {
    id: 'echo-seo',
    title: 'EchoSEO',
    subtitle: 'Unified SEO, AEO, GEO & WCAG 2.2 Intelligence Platform',
    badge: '01 · Flagship SaaS',
    tint: '#d9ecec',
    role: 'Full-Stack & AI Systems Architect',
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'Playwright', 'Celery', 'Next.js 15', 'TypeScript', 'Recharts'],
    summary:
      'Full-stack web audit & growth platform unifying technical SEO, Answer Engine Optimization, Generative Engine Optimization, and WCAG 2.2 accessibility with GSC/GA4/CrUX integrations.',
    challenge:
      'Teams juggle fragmented SEO crawlers, accessibility checkers, and AI-readiness tools without plain-English prioritization or drift tracking.',
    approach: [
      'Engineered an async FastAPI backend with SSRF-guarded BFS crawling, Playwright rendering, and 4-pillar scoring.',
      'Integrated encrypted Google Search Console, GA4, PSI v5 & CrUX telemetry alongside 17-rule drift detection.',
      'Built a Next.js 15 dashboard with Recharts KPIs, PDF executive reports, Fix Kits, and white-label client portals.',
    ],
    impact: 'End-to-end 4-pillar audit, reporting, and monitoring platform with automated test & accessibility gates.',
    githubUrl: 'https://github.com/jayesh5103/echo-seo',
    architectureModes: [
      {
        label: '4-Pillar Audit Pipeline',
        route: 'Next.js 15 → FastAPI SSE → SSRF-Guarded BFS + Playwright → Scorer & Fix Kit',
        detail: 'Streams live audit stages across SEO, AEO, GEO/WebMCP, and WCAG 2.2 POUR rules.',
      },
      {
        label: 'Telemetry & Drift Path',
        route: 'AES-256-GCM Vault → GSC / GA4 / PSI v5 → 17-Rule Diff Engine → Executive PDF',
        detail: 'Correlates search clicks, Core Web Vitals, and AI-assistant traffic into client-ready reports.',
      },
    ],
  },
  {
    id: 'ai-code-reviewer',
    title: 'AI Code Reviewer',
    subtitle: 'Explanation-First AI + RAG Static Analyzer',
    badge: '02 · RAG + LLM',
    tint: '#e5e2f2',
    role: 'Creator & Full-Stack Engineer',
    stack: ['Python', 'FastAPI', 'React', 'Groq Llama 3.3 70B', 'TF-IDF RAG', 'Pylint', 'ESLint'],
    summary:
      'Reviews Python and JavaScript snippets with human-friendly explanations backed by local PEP 8 / JS style-guide RAG and automatic linter fallback.',
    challenge:
      'Raw linters overwhelm developers with terse warnings, while pure LLM reviewers can fail if rate-limited or lack house style context.',
    approach: [
      'Built a local TF-IDF retriever grounding reviews in curated PEP 8 & JavaScript guidelines.',
      'Integrated Groq Llama 3.3 70B with MD5 response caching and Discord webhook alerts.',
      'Engineered automatic fallback to local Pylint and ESLint static analysis when APIs are unavailable.',
    ],
    impact: 'Live on Vercel + resilient zero-downtime reviews even without external LLM access.',
    githubUrl: 'https://github.com/jayesh5103/AI-Code-Reviewer',
    liveUrl: 'https://ai-code-reviewer-psi-one.vercel.app',
    architectureModes: [
      {
        label: 'Groq + RAG Mode',
        route: 'Code Input → MD5 Cache → TF-IDF Style Retriever → Llama 3.3 70B',
        detail: 'Produces clear, grounded refactoring explanations with security & style context.',
      },
      {
        label: 'Offline Linter Fallback',
        route: 'Code Input → Timeout/Fallback Guard → Pylint / ESLint Runner',
        detail: 'Guarantees deterministic static feedback even when LLM rate limits trigger.',
      },
    ],
  },
  {
    id: 'docgen-agent',
    title: 'docgen-agent',
    subtitle: 'Hand-Written Autonomous Reflection Agent',
    badge: '03 · Agentic AI',
    tint: '#ebe4d6',
    role: 'AI Systems Engineer',
    stack: ['Python', 'FastAPI', 'Pydantic', 'httpx', 'pytest'],
    summary:
      'Autonomous FastAPI service (`POST /agent`) that plans tasks from natural language, calls Python tools, self-reviews via reflection, and generates .docx files.',
    challenge:
      'Heavy agent frameworks obscure control flow and make multi-round verification hard to test reliably.',
    approach: [
      'Implemented a transparent, zero-framework orchestration loop in pure Python + Pydantic.',
      'Added multi-round self-reflection so the agent critiques and refines outputs before rendering.',
      'Validated edge cases and tool schemas with automated pytest suites.',
    ],
    impact: 'Deterministic, framework-free autonomous document generation.',
    githubUrl: 'https://github.com/jayesh5103/docgen-agent',
  },
  {
    id: 'rankengine-ai',
    title: 'RankEngine AI',
    subtitle: 'Autonomous SEO, AEO & GEO SaaS Monorepo',
    badge: '04 · Distributed SaaS',
    tint: '#d9eadf',
    role: 'Full-Stack & AI Architect',
    stack: ['TypeScript', 'React', 'Vite', 'Node.js', 'Python', 'FastAPI', 'MongoDB', 'Redis', 'Docker'],
    summary:
      'AI-native monorepo platform automating technical SEO crawls, site migration safety checks, and Google AI Overviews (GEO) optimization.',
    challenge:
      'Modern sites lose traffic during migrations and fail to appear in generative AI answers due to fragmented schema and slow audits.',
    approach: [
      'Architected npm workspace monorepo separating API (Express/TS), Web (React/Vite), and Python FastAPI worker queues.',
      'Automated technical crawl diagnostics, redirect validation, and structured data scoring.',
      'Containerized services with Docker Compose, Redis job queues, and GitHub Actions CI.',
    ],
    impact: 'Multi-service monorepo combining TypeScript Express, React, and Python FastAPI workers.',
    githubUrl: 'https://github.com/jayesh5103/RankEngine-AI',
    architectureModes: [
      {
        label: 'Technical Crawl Path',
        route: 'apps/web → apps/api (Express) → Redis Queue → apps/worker (FastAPI)',
        detail: 'Streams page status, canonicals, schema graphs, and Core Web Vitals signals.',
      },
      {
        label: 'GEO / AI Overview Path',
        route: 'Worker Crawler → LLM Synthesis → Answer-First + JSON-LD Recommendations',
        detail: 'Evaluates entity clarity and citation readiness for ChatGPT, Perplexity & Gemini.',
      },
    ],
  },
];

export const TIMELINE_NODES: TimelineNode[] = [
  {
    id: 'zuigo',
    title: 'Associate AI Engineer Intern',
    org: 'ZuiGo Pvt Ltd (zuigo.ai)',
    period: 'Current · Pune',
    detail: 'Building AI workflows, intelligent automation, and production agentic systems.',
    current: true,
  },
  {
    id: 'freelance',
    title: 'Freelance AI & Full-Stack Dev',
    org: 'Independent · Remote',
    period: 'Ongoing',
    detail: 'AI agents, 3D interactive web apps, OCR/CV models, Expo mobile & SEO/AEO/GEO audits.',
  },
  {
    id: 'mca',
    title: 'MCA (Master of Computer Applications)',
    org: 'MES IMCC, Pune',
    period: 'Pursuing',
    detail: 'Deepening distributed systems, AI engineering, and full-stack architecture.',
  },
  {
    id: 'hummingbyte',
    title: 'Software Developer',
    org: 'Hummingbyte Pvt Ltd',
    period: 'Prior Experience',
    detail: 'Developed responsive web designs and maintained high-performance web applications.',
  },
  {
    id: 'bca',
    title: 'B.C.A. (Science)',
    org: 'S.V.K.T College, Nashik',
    period: 'Foundation',
    detail: 'Computer science fundamentals paired with hands-on farming & agritech curiosity.',
  },
];

export const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    id: 'nashik-roots',
    step: 1,
    title: 'Nashik Roots & S.V.K.T College',
    place: 'Nashik, Maharashtra',
    era: 'B.C.A. (Science)',
    summary: 'Started my computer science journey in Nashik while staying deeply connected to local farming life.',
    x: -4.8,
    z: 2.2,
    color: '#0e7490',
  },
  {
    id: 'smart-farm',
    step: 2,
    title: 'Smart Farm & Agritech Lab',
    place: 'Field Telemetry Zone',
    era: 'Tech × Farming Passion',
    summary: 'Turning soil moisture, crop stages, and evapotranspiration into precision irrigation tools like FarmIQ.',
    x: 4.8,
    z: 1.4,
    color: '#15803d',
  },
  {
    id: 'hummingbyte',
    step: 3,
    title: 'Hummingbyte Pvt Ltd',
    place: 'Software Developer',
    era: 'Industry Foundation',
    summary: 'Built responsive web interfaces and maintained production applications in my first software role.',
    x: 3.4,
    z: -4.0,
    color: '#7c3aed',
  },
  {
    id: 'mes-imcc',
    step: 4,
    title: 'MES IMCC, Pune',
    place: 'Pune, Maharashtra',
    era: 'Pursuing MCA',
    summary: 'Moved to Pune for my MCA, shipping open-source AI agents, RankEngine AI, and AI Code Reviewer.',
    x: -2.2,
    z: -4.8,
    color: '#2563eb',
  },
  {
    id: 'zuigo',
    step: 5,
    title: 'ZuiGo Pvt Ltd (zuigo.ai)',
    place: 'Current Role · Pune',
    era: 'Associate AI Engineer Intern',
    summary: 'Engineering production AI pipelines, computer vision verification, and automation workflows.',
    x: -4.4,
    z: -1.8,
    color: '#0891b2',
  },
  {
    id: 'freelance-hub',
    step: 6,
    title: 'Freelance & Client Solutions',
    place: 'Worldwide Remote',
    era: 'Available for Projects',
    summary: 'Helping startups and founders ship AI agents, 3D web experiences, mobile apps, and GEO-ready sites.',
    x: 0.4,
    z: 4.6,
    color: '#b45309',
  },
];

export const FREELANCE_DECK: FlipDeckCard[] = [
  {
    id: 'web-3d-seo',
    category: '01 / 3D Web · SEO / AEO / GEO · WCAG · Security',
    title: '3D Web, Search & Security Engineering',
    tagline: 'Interactive Three.js experiences engineered for Google, AI engines, WCAG AA, and hardened headers.',
    deliverables: ['Three.js / WebGL 3D scenes', 'SEO, AEO & GEO structured schema', 'WCAG AA + CSP/HSTS security'],
    timeline: '1–3 weeks',
    bgLight: '#e3eff2',
    bgDark: '#17252a',
  },
  {
    id: 'app-software',
    category: '02 / Application & Software Dev',
    title: 'Full-Stack Web, Mobile & API Systems',
    tagline: 'Production React, TypeScript, FastAPI, Node.js, React Native (Expo) & Android Capacitor builds.',
    deliverables: ['Web SaaS & REST/WebSocket APIs', 'Expo Mobile & Capacitor Android', 'Automated pytest & CI/CD pipelines'],
    timeline: '2–5 weeks',
    bgLight: '#ece7f4',
    bgDark: '#201c2d',
  },
  {
    id: 'industry-automation',
    category: '03 / Industry Automations',
    title: 'Workflow, ERP & Browser Automations',
    tagline: 'Eliminate repetitive manual ops with scheduled pipelines, SAP data checks, and webhook bots.',
    deliverables: ['Playwright & API orchestration', 'ERP / SAP import comparison checks', 'Automated reporting & alerts'],
    timeline: '1–3 weeks',
    bgLight: '#f3ebd8',
    bgDark: '#282217',
  },
  {
    id: 'computer-vision',
    category: '04 / Computer Vision & OCR',
    title: 'Vision Detection & Document Verification',
    tagline: 'Custom OCR & visual inspection models for license plates, legal permits, and field verification.',
    deliverables: ['Plate & object bounding-box detection', 'Multi-page document OCR & validation', 'Real-time mobile & edge inference'],
    timeline: '2–4 weeks',
    bgLight: '#e1efe5',
    bgDark: '#16261d',
  },
  {
    id: 'ai-ml-agents',
    category: '05 / AI / ML & Agents',
    title: 'Autonomous AI Agents & ML Models',
    tagline: 'Self-reflecting LLM tool-calling agents and domain ML decision systems (including Agritech).',
    deliverables: ['Plan -> Execute -> Reflect agents', 'FastAPI + Pydantic tool orchestration', 'Predictive ML & telemetry models'],
    timeline: '1–4 weeks',
    bgLight: '#e7edf6',
    bgDark: '#192130',
  },
  {
    id: 'rag-systems',
    category: '06 / RAG & Knowledge Copilots',
    title: 'Hybrid RAG & Enterprise Search',
    tagline: 'Grounded AI answers over your PDFs, CSVs, and internal docs with zero-hallucination citations.',
    deliverables: ['Vector + TF-IDF hybrid retrieval', 'Structured SQL/Pandas + PDF routing', 'Source-cited Q&A & audit logs'],
    timeline: '1–3 weeks',
    bgLight: '#f1e5ea',
    bgDark: '#291c22',
  },
];

export const CODE_SNIPPETS: CodeSnippetPreset[] = [
  {
    id: 'farm-irrigation',
    title: 'Smart Farm Irrigation',
    domain: 'Agritech × AI',
    description: 'Calculates crop water stress & triggers precision drip irrigation from field sensors.',
    code: `// Jayesh's Agritech Decision Engine (Precision Farming)
const fieldPlots = [
  { crop: "Sugarcane", moisturePct: 34, tempC: 33, stage: "Vegetative" },
  { crop: "Onion", moisturePct: 62, tempC: 28, stage: "Bulb Formation" },
  { crop: "Soybean", moisturePct: 29, tempC: 35, stage: "Flowering" }
];

function evaluateIrrigation(plot) {
  const threshold = plot.stage === "Flowering" ? 45 : 40;
  const penalty = Math.max(0, (plot.tempC - 26) * 1.4);
  const effectiveMoisture = +(plot.moisturePct - penalty).toFixed(1);

  if (effectiveMoisture < threshold) {
    const litersPerSqM = Math.ceil((threshold - effectiveMoisture) * 0.65);
    return { ...plot, effectiveMoisture, action: "IRRIGATE_NOW", litersPerSqM };
  }
  return { ...plot, effectiveMoisture, action: "OPTIMAL_HOLD", litersPerSqM: 0 };
}

console.log("🌱 Precision Irrigation Telemetry:");
console.table(fieldPlots.map(evaluateIrrigation));`,
  },
  {
    id: 'agent-reflection',
    title: 'Agent Reflection Loop',
    domain: 'AI Engineering',
    description: 'Simulates a self-correcting Plan -> Execute -> Reflect agent loop like docgen-agent.',
    code: `// Autonomous Agent Loop (Plan -> Execute -> Reflect)
const tools = {
  crawlSite: (url) => ({ url, hasSchema: true, hasFaqGraph: false, lcpMs: 1420 }),
  patchGeo: (audit) => ({ ...audit, hasFaqGraph: true, score: 98 })
};

const initialAudit = tools.crawlSite("https://client-app.ai");
console.log("1. Initial Tool Output:", initialAudit);

if (!initialAudit.hasFaqGraph) {
  console.log("2. Reflection: Missing FAQ schema for AI engines - patching...");
  console.log("3. Final Verified State:", tools.patchGeo(initialAudit));
}`,
  },
  {
    id: 'aeo-geo-scorer',
    title: 'SEO / AEO / GEO Scorer',
    domain: 'Growth Engineering',
    description: 'Scores a page on structured schema, answer-first clarity, and AI crawler readiness.',
    code: `// Live SEO + AEO + GEO Readiness Scorer
const signals = {
  canonicalSet: true,
  jsonLdEntities: ["Person", "ProfessionalService", "FAQPage", "ItemList"],
  llmsTxtPublished: true,
  answerFirstFAQCount: 4,
  wcagContrastRatio: 7.4
};

function scoreReadiness(s) {
  let score = 0;
  if (s.canonicalSet) score += 20;
  if (s.jsonLdEntities.length >= 3) score += 25;
  if (s.llmsTxtPublished) score += 20;
  if (s.answerFirstFAQCount >= 3) score += 20;
  if (s.wcagContrastRatio >= 4.5) score += 15;
  return { score, grade: score >= 90 ? "A+ AI-Ready" : "Needs Work" };
}

console.log("Audit Result:", scoreReadiness(signals));`,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What freelance services does Jayesh Patil offer?',
    answer:
      'Jayesh builds custom AI agents & RAG workflows (FastAPI, Python, LLM orchestration), interactive 3D & full-stack web/mobile apps (React, TypeScript, Three.js, Expo, Android Capacitor), computer vision & OCR document verification systems, smart agriculture telemetry dashboards, and technical SEO, AEO, GEO & WCAG audits.',
  },
  {
    question: 'What is Jayesh Patil’s current role and education?',
    answer:
      'Jayesh is currently an Associate AI Engineer Intern at ZuiGo Pvt Ltd (zuigo.ai) and is pursuing his MCA at MES IMCC in Pune, Maharashtra. Previously, he worked as a Software Developer at Hummingbyte Pvt Ltd and completed his B.C.A. (Science) at S.V.K.T College, Nashik.',
  },
  {
    question: 'How does Jayesh connect his passion for farming with technology?',
    answer:
      'Farming is part of Jayesh’s roots and daily curiosity. He channels agricultural intuition into software like FarmIQ and precision irrigation decision models—pairing soil moisture, weather telemetry, and computer vision to make tools that respect real-world growers.',
  },
  {
    question: 'How is this portfolio optimized for SEO, AEO, and GEO?',
    answer:
      'Alongside the interactive 3D world and live code playground, the site ships a comprehensive Schema.org JSON-LD @graph (Person, WebSite, ProfessionalService, ItemList, FAQPage), semantic HTML landmarks, Open Graph metadata, and crawlable metadata configured cleanly under the hood.',
  },
];
