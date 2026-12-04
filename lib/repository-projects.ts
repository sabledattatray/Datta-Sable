// Read-only source review on 4 December 2026. No upstream benchmarks were rerun.
export const repositoryProjects = [
  {
    name: 'Aurora AI', repo: 'Aurora-ai', commit: '1c30d10398d4f4a04fb8e408f7553cf6dd3f7b0b',
    category: 'Local-first AI application', image: '/images/portfolio/aurora-repository-preview.webp',
    description: 'A browser-based assistant exploring local Ollama inference, on-device conversation storage, and explicit consent for cloud fallback.',
    problem: 'AI workflows can send private prompts and files to external services without making the data boundary clear.',
    approach: 'The source separates a browser chat interface, shared core package and cloud gateway. Consent and local storage are visible parts of the design.',
    evidence: ['web/src/components/chat/ConsentDialog.tsx', 'packages/core/src/export-import.test.ts', 'gateway/src/gateway.test.ts'],
    limitation: 'Repository interface preview. Local models require a compatible Ollama installation. Published test counts, privacy guarantees and deployment readiness were not independently certified.',
    tools: ['TypeScript', 'Next.js', 'Ollama', 'IndexedDB'],
  },
  {
    name: 'AAROHAN AI', repo: 'aarohan-ai', commit: '17300a72a40625b2ded39ade23435289f9e7246f',
    category: 'AI research & engineering', image: '/images/portfolio/aarohan-repository-preview.webp',
    description: 'A local-first AI research workspace combining chat, persistent memory, document workflows and model experimentation.',
    problem: 'Local AI prototypes need explicit boundaries between model output, persistent memory and deterministic tools.',
    approach: 'Python modules separate model architecture, cognitive memory and chat templates. The repository documents workstation-dependent execution and multiple research tools.',
    evidence: ['aarohan/model.py', 'aarohan/cognitive_memory.py', 'docs/chat-local.md'],
    limitation: 'Research project, not a validated foundation-model or enterprise deployment claim. Model quality, training results and hardware benchmarks were not reproduced in this review.',
    tools: ['Python', 'PyTorch', 'FastAPI', 'SQLite'],
  },
  {
    name: 'ATS AI', repo: 'atsai-hr', commit: '1264cb28d398a1c3987e0e070456f3fe9e9ed4de',
    category: 'Workforce application prototype', image: null,
    description: 'An HRMS and applicant-tracking prototype with separate web and API packages and workforce-management interfaces.',
    problem: 'Hiring and workforce operations become hard to maintain when every workflow is a separate application.',
    approach: 'A monorepo separates the Next.js web application, NestJS API and shared packages, with documented recruitment, employee and payroll interfaces.',
    evidence: ['apps/web/app/(dashboard)/payroll/page.tsx', 'apps/api', 'README.md'],
    limitation: 'Application prototype in development. The reviewed payroll page uses in-file demo records. Payroll processing, statutory compliance and production customer adoption were not verified.',
    tools: ['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL'],
  },
] as const;
