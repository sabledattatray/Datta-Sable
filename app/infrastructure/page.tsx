import { Metadata } from 'next';
import Link from 'next/link';
import { Layers, Zap, GitBranch, Share2, Download, Database, Workflow } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getDynamicPage } from '@/lib/dynamic-page';
import DynamicPageRenderer from '@/components/DynamicPageRenderer';

export const metadata: Metadata = {
  title: { absolute: 'Creator Infrastructure Hub | Surgical AI Systems | Datta Sable' },
  description: 'The definitive hub for automation systems, AI content pipelines, and execution chains for modern technical creators.',
  openGraph: {
    title: 'Creator Infrastructure Hub | Surgical AI Systems',
    description: 'Automation systems, AI content pipelines, and execution chains for modern technical creators.',
    url: 'https://dattasable.com/infrastructure',
    type: 'website',
    images: [{ url: '/images/datta-sable-og.webp', width: 1200, height: 630, alt: 'Creator Infrastructure Hub \u2014 Datta Sable' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Creator Infrastructure Hub | Surgical AI Systems',
    description: 'Automation systems, AI pipelines, and execution chains for technical creators.',
    images: ['/images/datta-sable-og.webp'],
  },
  alternates: { canonical: 'https://dattasable.com/infrastructure' },
};


const INFRA_SECTIONS = [
  {
    title: 'Automation Systems',
    description: 'Autonomous workflows that handle everything from data collection to final publishing.',
    icon: <Zap className="text-yellow-500" />,
    link: '/chains',
    color: 'yellow'
  },
  {
    title: 'AI Content Pipelines',
    description: 'Modular pipelines for high-fidelity technical writing and asset generation.',
    icon: <Layers className="text-indigo-500" />,
    link: '/templates',
    color: 'indigo'
  },
  {
    title: 'Execution Chains',
    description: 'Serialized logic structures for repeatable business and technical outcomes.',
    icon: <GitBranch className="text-cyan-500" />,
    link: '/knowledge/architecture',
    color: 'cyan'
  }
];

export default async function InfrastructureHub() {
  const dynamicPage = await getDynamicPage('infrastructure');
  if (dynamicPage) {
    return <DynamicPageRenderer title={dynamicPage.title} excerpt={dynamicPage.excerpt} content={dynamicPage.content} />;
  }

  return (
    <main className="min-h-screen bg-[var(--bg)]">
      <Navbar />
      
      <section className="section pt-32 pb-20">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <div className="label-tech mb-6 text-[var(--accent)] mx-auto">Infrastructure Hub</div>
            <h1 style={{ fontSize: 'clamp(2.5rem, 8vw, 4rem)', fontFamily: 'var(--font-syne), sans-serif' }} className="mb-8">
              Surgical <span className="text-[var(--accent)]">Infrastructure</span> for Creators
            </h1>
            <p className="text-xl text-[var(--muted)] mb-12 max-w-2xl mx-auto">
              Open-source frameworks, automation blueprints, and execution systems designed for builders who value precision over volume.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/knowledge/architecture" className="btn-primary flex items-center gap-2">
                <Workflow size={18} /> Explore Architectures
              </Link>
              <Link href="/dashboards" className="btn-outline flex items-center gap-2">
                <Database size={18} /> Preview Dashboards
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-[var(--border)] bg-[var(--surface1)]">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {INFRA_SECTIONS.map((section) => (
              <div key={section.title} className="p-8 border border-[var(--border)] bg-[var(--surface2)] hover:border-[var(--accent)] transition-all group">
                <div className="w-12 h-12 rounded-sm mb-6 flex items-center justify-center bg-[var(--bg)] border border-[var(--border)] group-hover:scale-110 transition-transform">
                  {section.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{section.title}</h3>
                <p className="text-[var(--muted)] mb-8 text-sm leading-relaxed">{section.description}</p>
                <Link href={section.link} className="mono text-[length:var(--text-small)] uppercase tracking-widest text-[var(--accent)] hover:underline flex items-center gap-2">
                  View Specifications <Share2 size={12} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-[var(--border)]">
        <div className="container">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="flex-1">
              <div className="label-tech mb-6 text-cyan-500">Asset 1</div>
              <h2 className="text-4xl font-bold mb-6" style={{ fontFamily: 'var(--font-syne), sans-serif' }}>Downloadable <span className="text-cyan-500">Frameworks</span></h2>
              <p className="text-[var(--muted)] mb-8 text-lg">
                Inspect example workflow sketches, SQL schemas, and prompt sequences. Configure credentials separately and validate each step on non-sensitive sample data before adapting a design.
              </p>
              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-3 text-sm">
                  <Download size={16} className="text-[var(--accent)]" /> Content workflow design sketch
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <Download size={16} className="text-cyan-500" /> Revenue Intelligence SQL Schema
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <Download size={16} className="text-[var(--accent)]" /> Example prompt sequences
                </li>
              </ul>
              <Link href="/knowledge/architecture" className="btn-minimal">Browse Full Library</Link>
            </div>
            <div className="flex-1 w-full p-4 bg-[var(--surface2)] border border-[var(--border)] rounded-sm">
              <div className="flex items-center gap-2 mb-4 p-3 bg-[var(--bg)] border border-[var(--border)]">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="mono text-[length:var(--text-small)] ml-4 opacity-50">workflow.json</span>
              </div>
              <pre className="text-[length:var(--text-small)] mono text-cyan-500 overflow-x-auto p-4 leading-6">
{`{
  "name": "Surgical Workflow",
  "version": "1.0",
  "nodes": [
    { "type": "webhook", "position": [100, 200] },
    { "type": "ai_agent", "position": [300, 200] },
    { "type": "formatter", "position": [500, 200] }
  ],
  "connections": { ... }
}`}
              </pre>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-[var(--border)] bg-[var(--surface1)]">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="label-tech mb-4 text-[var(--accent)]">Architecture Standards</div>
            <h2 className="text-3xl font-bold mb-6" style={{ fontFamily: 'var(--font-syne), sans-serif' }}>
              Why Deterministic Infrastructure Beats Ad-Hoc Prompting
            </h2>
            <p className="text-[var(--muted)] mb-6 leading-relaxed">
              Most AI and data automation prototypes fail in production because they rely on fragile, single-turn prompts without
              typed input validation, idempotency, or observability. The Surgical Infrastructure Hub standardizes every workflow
              into discrete, testable stages—separating intent classification, schema validation, and downstream execution.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div className="p-6 border border-[var(--border)] bg-[var(--surface2)]">
                <h3 className="text-lg font-bold mb-2">1. Schema-First Contracts</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">
                  Every node in an execution chain communicates through strict JSON Schema or Zod contracts, preventing malformed
                  payloads from propagating into warehouses, CRM pipelines, or publishing APIs.
                </p>
              </div>
              <div className="p-6 border border-[var(--border)] bg-[var(--surface2)]">
                <h3 className="text-lg font-bold mb-2">2. Auditable Observability</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">
                  Each run records correlation IDs, latency budgets, token consumption, and deterministic fallback paths so
                  engineering teams can replay or debug any step without guesswork.
                </p>
              </div>
              <div className="p-6 border border-[var(--border)] bg-[var(--surface2)]">
                <h3 className="text-lg font-bold mb-2">3. Zero-Trust Credential Isolation</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">
                  API keys, warehouse connections, and OAuth tokens are scoped per environment and decoupled from prompt templates,
                  ensuring safe version control in Git.
                </p>
              </div>
              <div className="p-6 border border-[var(--border)] bg-[var(--surface2)]">
                <h3 className="text-lg font-bold mb-2">4. Reusable Blueprints &amp; RFCs</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">
                  Explore our <Link href="/knowledge/rfc" className="text-[var(--accent)] underline">Engineering RFCs</Link>,{' '}
                  <Link href="/knowledge/patterns" className="text-[var(--accent)] underline">Design Patterns</Link>, and{' '}
                  <Link href="/glossary" className="text-[var(--accent)] underline">Technical Glossary</Link> to adopt proven
                  standards across your data and AI stack.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
