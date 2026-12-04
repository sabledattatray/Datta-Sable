import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { LayoutDashboard } from 'lucide-react';
import WorkspaceClient from './WorkspaceClient';

export const metadata: Metadata = {
  title: { absolute: 'AI Workspace — Your Command Center for Data & AI Tools | Datta Sable' },
  description:
    'The AI Workspace by Datta Sable is your personal command center for data analytics, AI prompt engineering, and LinkedIn content workflows. Access saved sessions, cross-tool pipelines, and recent blueprints all in one place.',
  keywords: [
    'AI workspace',
    'data analytics tools',
    'AI prompt engineering',
    'LinkedIn content tools',
    'SEO meta generator workspace',
    'cross-tool pipeline',
    'Datta Sable tools',
  ],
  alternates: {
    canonical: 'https://dattasable.com/tools/workspace',
  },
  openGraph: {
    title: 'AI Workspace — Your Command Center for Data & AI Tools',
    description:
      'Access all your AI and data tools in one place. Resume saved sessions, run cross-tool pipelines, and power up your workflow with the Datta Sable Workspace.',
    url: 'https://dattasable.com/tools/workspace',
    siteName: 'Datta Sable',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Workspace — Command Center for Data & AI Tools',
    description:
      'Resume AI sessions, run cross-tool pipelines, and manage your workflows from a single workspace.',
  },
};

export default function AIWorkspacePage() {
  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <Navbar />

      <main className="boxed-wrapper" style={{ marginBottom: '80px' }}>
        <section className="section" style={{ paddingTop: 'clamp(6rem, 10vw, 8rem)' }}>
          <div className="container">

            {/* Static header — fully indexable by Google */}
            <div style={{ maxWidth: 800, marginBottom: '4rem' }}>
              <div className="flex items-center gap-3 mb-4">
                <div style={{ color: 'var(--accent)', padding: '8px', background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: '6px' }}>
                  <LayoutDashboard size={20} />
                </div>
                <div className="label-tech">CORE-ORCHESTRATION-V1.0</div>
              </div>
              <h1 style={{ fontSize: 'clamp(2.5rem, 8vw, 4rem)', lineHeight: 1, marginBottom: '1.5rem' }}>
                Surgical <span className="hero-title">Workspace</span>
              </h1>
              <p style={{ color: 'var(--muted)', fontSize: '1.1rem', lineHeight: 1.6 }}>
                The command center for your creative technical workflow. Access recent sessions, saved blueprints,
                and cross-tool pipelines — all in one place. Built for data analysts, AI practitioners, and
                professionals who want to move fast without losing context.
              </p>
            </div>

            {/* Static description for SEO */}
            <div style={{ maxWidth: 800, marginBottom: '3rem' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem' }}>
                What is the AI Workspace?
              </h2>
              <p style={{ color: 'var(--muted)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '1rem' }}>
                The AI Workspace is a unified hub that connects all of Datta Sable&apos;s tools — from the{' '}
                <a href="/tools/ai-prompt-generator" style={{ color: 'var(--accent)' }}>AI Prompt Generator</a> to the{' '}
                <a href="/tools/seo-meta-generator" style={{ color: 'var(--accent)' }}>SEO Meta Generator</a> and{' '}
                <a href="/tools/linkedin-formatter" style={{ color: 'var(--accent)' }}>LinkedIn Formatter</a>. Resume
                saved sessions instantly, chain tools together in intelligent pipelines, and stay focused on what matters.
              </p>
              <p style={{ color: 'var(--muted)', fontSize: '1rem', lineHeight: 1.7 }}>
                Sessions are saved locally in your browser, so your work is always private, always available, and never
                requires an account. Use the Blog-to-LinkedIn pipeline to go from an SEO-optimised draft to a polished
                LinkedIn announcement in minutes.
              </p>
            </div>

            {/* Interactive client component (recent sessions, pipelines, etc.) */}
            <WorkspaceClient />

            {/* Deep-dive guide & workflow documentation for SEO */}
            <section style={{ maxWidth: 800, marginTop: '4rem', paddingTop: '3rem', borderTop: '1px solid var(--border)' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>
                Core Cross-Tool Workflows in the AI Workspace
              </h2>
              <p style={{ color: 'var(--muted)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                Modern analytics and content engineering rarely happens in a single prompt. Instead of copying and pasting
                outputs across disconnected browser tabs, the AI Workspace chains specialized deterministic utilities into
                repeatable production pipelines:
              </p>
              <ul style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: 1.8, paddingLeft: '1.25rem', marginBottom: '2rem' }}>
                <li>
                  <strong style={{ color: 'var(--text)' }}>1. Intent-to-Prompt Pipeline:</strong> Draft structured system prompts in the{' '}
                  <a href="/tools/ai-prompt-generator" style={{ color: 'var(--accent)' }}>AI Prompt Generator</a>, then audit them
                  for ambiguity and constraint coverage in the{' '}
                  <a href="/tools/prompt-auditor" style={{ color: 'var(--accent)' }}>Prompt Auditor</a>.
                </li>
                <li>
                  <strong style={{ color: 'var(--text)' }}>2. Research-to-SEO Publishing Pipeline:</strong> Optimize token budgets with the{' '}
                  <a href="/tools/context-optimizer" style={{ color: 'var(--accent)' }}>Context Optimizer</a>, verify article length in the{' '}
                  <a href="/tools/word-counter" style={{ color: 'var(--accent)' }}>Word Counter</a>, and generate search-ready titles,
                  descriptions, and JSON-LD in the{' '}
                  <a href="/tools/seo-meta-generator" style={{ color: 'var(--accent)' }}>SEO Meta Generator</a> and{' '}
                  <a href="/tools/schema-generator" style={{ color: 'var(--accent)' }}>Schema Generator</a>.
                </li>
                <li>
                  <strong style={{ color: 'var(--text)' }}>3. BI &amp; Executive Distribution Pipeline:</strong> Model financial impact in the{' '}
                  <a href="/tools/bi-roi-calculator" style={{ color: 'var(--accent)' }}>BI ROI Calculator</a>, generate architecture diagrams
                  with <a href="/tools/mermaid-forge" style={{ color: 'var(--accent)' }}>Mermaid Forge</a>, and format technical breakdowns
                  for distribution in the{' '}
                  <a href="/tools/linkedin-formatter" style={{ color: 'var(--accent)' }}>LinkedIn Formatter</a>.
                </li>
              </ul>

              <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>
                Local-First Privacy &amp; Session Persistence
              </h2>
              <p style={{ color: 'var(--muted)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                Every session snapshot, prompt draft, and blueprint stored in the AI Workspace remains strictly inside your
                browser&apos;s local storage. No proprietary schemas, DAX formulas, or internal business metrics are transmitted to
                external third-party analytics servers, making the workspace safe for enterprise architects and BI consultants.
              </p>

              <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>
                Frequently Asked Questions
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', color: 'var(--muted)', fontSize: '0.95rem', lineHeight: 1.7 }}>
                <div>
                  <h3 style={{ color: 'var(--text)', fontWeight: 600, marginBottom: '0.25rem' }}>Do I need an account to save workspace sessions?</h3>
                  <p>No. Sessions persist automatically in browser storage so you can resume work immediately across refreshes without logging in.</p>
                </div>
                <div>
                  <h3 style={{ color: 'var(--text)', fontWeight: 600, marginBottom: '0.25rem' }}>Are the workspace tools free for commercial projects?</h3>
                  <p>Yes. All utilities—from the Open MIS simulator to the Schema Generator—are free to use for client deliverables, enterprise BI models, and technical documentation.</p>
                </div>
              </div>
            </section>

          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
