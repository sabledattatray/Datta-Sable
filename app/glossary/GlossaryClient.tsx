'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Crosshair from '@/components/Crosshair';
import { motion } from 'framer-motion';
import { Search, Hash, ExternalLink, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { GLOSSARY_TERMS } from '@/data/glossary';

const RELATED_LEXICON_PATHS = [
  {
    title: 'Few-Shot Prompting Strategies',
    href: '/glossary/few-shot-prompting-strategies',
    label: 'PROMPTING'
  },
  {
    title: 'Gemini SEO Pipelines',
    href: '/templates/gemini-research-pipeline',
    label: 'SEO'
  },
  {
    title: 'High-CTR Meta Structures',
    href: '/templates/high-ctr-meta-structures',
    label: 'META'
  },
  {
    title: 'AI & Analytics Architecture Comparisons',
    href: '/knowledge/comparisons',
    label: 'ANALYSIS'
  }
];

export default function GlossaryIndex() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTerms = GLOSSARY_TERMS.filter(t => 
    t.term.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <Navbar />
      
      <main className="boxed-wrapper pt-32 pb-24">
        <Crosshair position="tl" />
        
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-4 mb-8">
              <Link href="/knowledge" className="mono text-[length:var(--text-small)] text-[var(--accent)] hover:underline flex items-center gap-2">
                ← BACK_TO_KNOWLEDGE_HUB
              </Link>
            </div>

            <div className="label-tech mb-8 text-[var(--accent)]">Technical Dictionary</div>
            <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontFamily: "'Syne', sans-serif", fontWeight: 600, marginBottom: '2rem', lineHeight: 1.1 }}>
              Infrastructure <span style={{ color: 'var(--accent)' }}>Glossary.</span>
            </h1>
            <p style={{ color: 'var(--muted)', fontSize: '1.2rem', marginBottom: '5rem', lineHeight: 1.6 }}>
              A definitive index of the terminology, acronyms, and protocols defining the 
              Surgical AI Workspace.
            </p>

            <div className="mb-16 border border-[var(--border)] bg-[var(--surface2)] p-6">
              <div className="label-tech mb-5 text-[var(--accent)]">Related Lexicon Paths</div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {RELATED_LEXICON_PATHS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="no-underline group border border-[var(--border)] bg-[var(--bg)] p-4 hover:border-[var(--accent)] transition-colors"
                  >
                    <span className="mono text-[length:var(--text-small)] text-[var(--muted)] uppercase tracking-widest">{item.label}</span>
                    <div className="mt-2 flex items-center justify-between gap-3 text-[var(--text)]">
                      <span className="text-sm font-bold group-hover:text-[var(--accent)] transition-colors">{item.title}</span>
                      <ChevronRight size={13} className="text-[var(--accent)] group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="relative mb-16">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-[var(--muted)]" size={20} />
              <input 
                type="text" 
                placeholder="Search terminology, acronyms, or categories..."
                className="w-full bg-[var(--surface1)] border border-[var(--border)] rounded-sm py-5 pl-16 pr-6 text-sm focus:border-[var(--accent)] transition-colors outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 mb-32">
              {filteredTerms.map((t, i) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="p-8 border border-[var(--border)] bg-[var(--surface1)] rounded-sm group hover:border-[var(--accent)]/30 transition-colors"
                >
                  <Link href={`/glossary/${t.slug}`} className="no-underline">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                      <div className="flex items-center gap-3">
                        <Hash size={14} className="text-[var(--accent)]" />
                        <h3 className="text-xl font-bold group-hover:text-[var(--accent)] transition-colors">{t.term}</h3>
                        <span className="mono text-[length:var(--text-small)] px-2 py-0.5 bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/20 rounded-full">{t.category}</span>
                      </div>
                      <span className="mono text-[length:var(--text-small)] opacity-40">ID: {t.id}</span>
                    </div>
                    <p className="text-sm text-[var(--muted)] leading-relaxed mb-6">{t.definition}</p>
                    <div className="flex items-center gap-2 text-[var(--accent)] text-[length:var(--text-small)] mono font-bold tracking-widest group-hover:gap-4 transition-all uppercase">
                      VIEW_DETAILED_LEXICON <ChevronRight size={12} />
                    </div>
                  </Link>
                </motion.div>
              ))}
              {filteredTerms.length === 0 && (
                <div className="p-20 text-center border border-dashed border-[var(--border)] rounded-sm">
                  <p className="text-[var(--muted)]">No matching terminology found in the current index.</p>
                </div>
              )}
            </div>

            <div className="p-12 border border-[var(--border)] bg-[var(--surface2)] rounded-sm text-center mb-16">
              <h2 className="text-2xl font-bold mb-4">Request Terminology Addition</h2>
              <p className="text-[var(--muted)] mb-8 max-w-md mx-auto">
                Is there a framework component missing from our technical dictionary? Submit a request for term indexing.
              </p>
              <Link href="/contact" className="btn-primary py-3 px-8 inline-flex items-center gap-2 mx-auto no-underline">
                <ExternalLink size={16} /> Submit Term Proposal
              </Link>
            </div>

            <div className="p-8 md:p-12 border border-[var(--border)] bg-[var(--surface1)] rounded-sm">
              <div className="label-tech mb-4 text-[var(--accent)]">Editorial Standards</div>
              <h2 className="text-2xl font-bold mb-4">How This Technical Glossary Is Structured</h2>
              <p className="text-sm text-[var(--muted)] leading-relaxed mb-4">
                Enterprise AI, Microsoft Fabric, and modern data engineering teams frequently talk past one another when terms
                like semantic models, deterministic routing, context windows, and execution chains are used inconsistently.
                Every entry in this lexicon is authored with production architecture context—defining not only what a concept
                means, but where it sits in a real system boundary.
              </p>
              <p className="text-sm text-[var(--muted)] leading-relaxed mb-4">
                Entries span four core engineering domains: <strong>Prompt &amp; Intent Architecture</strong> (hardening,
                few-shot conditioning, operator intent mapping), <strong>Workflow &amp; Execution Chains</strong> (DAGs,
                stateful retries, schema gates), <strong>SEO &amp; Content Engineering</strong> (canonicalization, structured
                JSON-LD, topical authority), and <strong>BI &amp; Lakehouse Analytics</strong> (OneLake, Direct Lake, DAX
                filter context).
              </p>
              <p className="text-sm text-[var(--muted)] leading-relaxed mb-6">
                Pair these definitions with our hands-on{' '}
                <Link href="/knowledge/standards" className="text-[var(--accent)] underline">Engineering Standards</Link>,{' '}
                <Link href="/templates" className="text-[var(--accent)] underline">Production Templates</Link>, and{' '}
                <Link href="/blog" className="text-[var(--accent)] underline">Technical Blog</Link> to apply each concept
                directly in your own codebase.
              </p>

              <div className="space-y-6 pt-6 border-t border-[var(--border)]">
                <div>
                  <h3 className="text-lg font-bold mb-2 text-[var(--text)]">
                    1. Prompt Hardening vs. Deterministic Execution Chains
                  </h3>
                  <p className="text-sm text-[var(--muted)] leading-relaxed mb-2">
                    In production AI and automation engineering, teams frequently conflate <strong>prompt engineering</strong> with <strong>system reliability</strong>. Prompt hardening (<Link href="/knowledge/rfc/001-prompt-hardening" className="text-[var(--accent)] underline">RFC-001</Link>) constrains how an operator&apos;s natural-language request is framed, typed, and guarded against injection or instruction drift. An execution chain (<Link href="/knowledge/rfc/002-execution-chains" className="text-[var(--accent)] underline">RFC-002</Link>), by contrast, is the deterministic DAG (Directed Acyclic Graph) that validates outputs against strict JSON schemas, enforces idempotent retries, and routes failures to quarantine before any downstream database or dashboard is updated.
                  </p>
                  <p className="text-sm text-[var(--muted)] leading-relaxed">
                    Likewise, operator intent mapping (<Link href="/knowledge/rfc/003-intent-mapping" className="text-[var(--accent)] underline">RFC-003</Link>) bridges user phrasing to explicit, auditable tool invocations—ensuring probabilistic language models never execute unvalidated SQL or financial mutations without a deterministic gate.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-bold mb-2 text-[var(--text)]">
                    2. Microsoft Fabric &amp; Semantic Layer Disambiguation
                  </h3>
                  <p className="text-sm text-[var(--muted)] leading-relaxed mb-2">
                    Analytics terminology is equally prone to costly confusion. A <strong>Lakehouse</strong> in <Link href="/knowledge/microsoft-fabric" className="text-[var(--accent)] underline">Microsoft Fabric</Link> stores Delta Parquet tables in OneLake for Spark and read-only T-SQL analytics endpoints, whereas a <strong>Fabric Data Warehouse</strong> provides full multi-table ACID T-SQL transactions. Confusing the two leads teams to attempt <code>UPDATE</code> or <code>MERGE</code> statements against a read-only SQL analytics endpoint.
                  </p>
                  <p className="text-sm text-[var(--muted)] leading-relaxed">
                    Similarly, <strong>Direct Lake</strong> is not &ldquo;live DirectQuery&rdquo;—it loads Parquet column segments directly into VertiPaq memory on demand, but silently falls back to DirectQuery if unsupported SQL views or certain Row-Level Security (RLS) patterns are present. Inside <Link href="/knowledge/dax" className="text-[var(--accent)] underline">DAX</Link>, distinguishing <strong>row context</strong> (iterating row-by-row inside calculated columns or <code>SUMX</code>) from <strong>filter context</strong> (set by slicers, visuals, and <code>CALCULATE</code>) is essential to prevent context-transition bugs. Review <Link href="/knowledge/comparisons" className="text-[var(--accent)] underline">architecture comparisons</Link> for concrete trade-offs.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-bold mb-2 text-[var(--text)]">
                    3. Data Quality, Weighted KPIs, and Export Security Terms
                  </h3>
                  <p className="text-sm text-[var(--muted)] leading-relaxed mb-2">
                    Three operational concepts appear across every enterprise MIS engagement: (1) <strong>Idempotency</strong>—guaranteeing that re-running a failed daily ETL job produces the exact same Gold table state without duplicate rows; (2) <strong>Weighted Ratio Aggregation</strong>—computing rates as <code>SUM(numerator) / SUM(denominator)</code> rather than averaging pre-computed branch percentages, which we demonstrate interactively in the <Link href="/labs/weighted-kpi" className="text-[var(--accent)] underline">Weighted KPI Lab</Link> and <Link href="/research/weighted-kpi-aggregation" className="text-[var(--accent)] underline">aggregation research</Link>; and (3) <strong>DDE / Formula Sanitization</strong>—neutralizing leading <code>=</code>, <code>+</code>, <code>-</code>, and <code>@</code> characters in exported CSVs so Excel cannot execute injected commands, with formula-audit patterns illustrated in <Link href="/tools/open-mis" className="text-[var(--accent)] underline">Nexdial OpenMIS</Link>.
                  </p>
                  <p className="text-sm text-[var(--muted)] leading-relaxed mb-6">
                    When documenting these boundaries for engineering reviews, pair clear glossary definitions with version-controlled diagrams in <Link href="/tools/mermaid-forge" className="text-[var(--accent)] underline">Mermaid Forge</Link>, and inspect how these standards are applied in live systems across our <Link href="/portfolio" className="text-[var(--accent)] underline">portfolio</Link>, <Link href="/services" className="text-[var(--accent)] underline">consulting services</Link>, and <Link href="/trust/security" className="text-[var(--accent)] underline">security center</Link>.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-bold mb-2 text-[var(--text)]">
                    4. Using This Lexicon in Architecture Reviews &amp; Team Onboarding
                  </h3>
                  <p className="text-sm text-[var(--muted)] leading-relaxed">
                    Ambiguous vocabulary is one of the cheapest bugs to fix and one of the most expensive to ignore. During sprint planning or vendor evaluations, require teams to cite exact system-boundary terms: specify whether a dataset is Import, DirectQuery, or Direct Lake; whether an automation job is idempotent or append-only; and whether a KPI is additive, semi-additive, or a weighted ratio. Cross-reference these terms with our <Link href="/knowledge" className="text-[var(--accent)] underline">Knowledge Hub</Link>, <Link href="/certification" className="text-[var(--accent)] underline">certification readiness guide</Link>, <Link href="/products" className="text-[var(--accent)] underline">digital blueprints</Link>, and <Link href="/contact" className="text-[var(--accent)] underline">consulting intake</Link> whenever scoping new data initiatives.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-bold mb-2 text-[var(--text)]">
                    5. Cross-Referencing Definitions With Live Labs &amp; Empirical Research
                  </h3>
                  <p className="text-sm text-[var(--muted)] leading-relaxed mb-2">
                    A dictionary entry only becomes operationally useful when you can see the underlying failure mode in action. Whenever you encounter terms like <strong>join fan-out</strong>, <strong>full-population profiling</strong>, or <strong>query folding</strong> in a design review, pair the glossary definition with our reproducible research notes. For example, our <Link href="/research/sql-join-aggregation" className="text-[var(--accent)] underline">SQL join aggregation study</Link> demonstrates how an unguarded 1-to-many join silently doubles header revenue, while the <Link href="/research/exact-versus-sampled-profiling" className="text-[var(--accent)] underline">exact versus sampled profiling note</Link> shows why inspecting only the first 100 rows misses rare schema drift.
                  </p>
                  <p className="text-sm text-[var(--muted)] leading-relaxed">
                    For hands-on practice, test your understanding across our <Link href="/knowledge/excel" className="text-[var(--accent)] underline">Excel</Link>, <Link href="/knowledge/power-query" className="text-[var(--accent)] underline">Power Query</Link>, <Link href="/knowledge/sql" className="text-[var(--accent)] underline">SQL</Link>, and <Link href="/knowledge/power-bi" className="text-[var(--accent)] underline">Power BI</Link> topic tracks, or estimate the operational impact of eliminating manual spreadsheet definitions using the <Link href="/tools/bi-roi-calculator" className="text-[var(--accent)] underline">BI ROI Calculator</Link>. Establishing shared definitions across finance, operations, and engineering prevents metric drift before code is written and gives analysts a concrete checklist for reviewing pull requests, DAX measures, and executive MIS packs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <Crosshair position="br" />
      </main>
      
      <Footer />
    </div>
  );
}
