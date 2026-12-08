'use client';

import { useCallback } from 'react';
import { useState, useEffect, useRef } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Zap, Trash2, Copy, Check, ArrowLeft, Layout, Share2, Maximize2, Code2, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useSurgicalPersistence } from '@/lib/hooks/useSurgicalPersistence';
import OperatorPanel from '@/components/tools/OperatorPanel';
import { useTheme } from '@/components/ThemeProvider';

// Mermaid CDN initialization


export default function MermaidForge() {
  const [input, setInput] = useSurgicalPersistence('mermaid-input', 'graph TD\n  A[Input] --> B{Surgical AI}\n  B --> C[Blueprint]\n  B --> D[Execution]\n  C --> E[Output]\n  D --> E');
  const [copied, setCopied] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const { theme } = useTheme();



  const renderVersion = useRef(0);
  const renderDiagram = useCallback(async () => {
    const version = ++renderVersion.current;
    if (!previewRef.current) return;
    setError(null);
    
    try {
      const mermaid = (await import('mermaid')).default;
      const isLightTheme = theme === 'light';

      mermaid.initialize({
        startOnLoad: false,
        theme: isLightTheme ? 'default' : 'dark',
        securityLevel: 'strict',
        flowchart: {
          useMaxWidth: true,
          htmlLabels: false
        },
        themeVariables: isLightTheme ? {
          background: 'transparent',
          primaryColor: '#e0f2fe',
          primaryTextColor: '#000000',
          lineColor: '#cbd5e1',
          primaryBorderColor: '#cbd5e1',
          nodeBorder: '#cbd5e1',
          mainBkg: '#ffffff',
          textColor: '#000000',
          actorTextColor: '#000000',
          actorBkg: '#ffffff',
          signalColor: '#0059B3',
          signalLineColor: '#cbd5e1',
        } : {
          background: '#0d1117',
          primaryColor: '#00e5ff',
          primaryTextColor: '#fff',
          lineColor: '#2f363d'
        }
      });

      const id = `mermaid-forge-svg-${theme}`;
      const { svg } = await mermaid.render(id, input);
      if (version === renderVersion.current && previewRef.current) previewRef.current.innerHTML = svg;
    } catch {
      if (version === renderVersion.current) setError('Invalid Mermaid Syntax. Check your structure.');
    }
  }, [input, theme]);

  useEffect(() => {
    const versionRef = renderVersion;
    void renderDiagram();
    return () => { versionRef.current++; };
  }, [renderDiagram]);

  const handleCopy = () => {
    navigator.clipboard.writeText(input);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <Navbar />
      <main className="boxed-wrapper" style={{ marginBottom: '80px' }}>
        <section className="section" style={{ paddingTop: 'clamp(6rem, 10vw, 8rem)' }}>
          <div className="container">
            <Link 
              href="/tools" 
              className="flex items-center gap-2 text-[var(--muted)] hover:text-[var(--accent)] transition-colors mb-12 mono text-xs no-underline"
            >
              <ArrowLeft size={14} /> BACK_TO_HUB
            </Link>

            <div style={{ maxWidth: 800, marginBottom: '4rem' }}>
              <div className="flex items-center gap-3 mb-4">
                <div style={{ color: 'var(--accent)', padding: '8px', background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: '6px' }}>
                  <Layout size={20} />
                </div>
                <div className="label-tech">VISUAL-ARCHITECTURE-V1.0</div>
              </div>
              <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', lineHeight: 1.1, marginBottom: '1.5rem' }}>
                Mermaid Diagram <span className="hero-title">Forge</span>
              </h1>
              <p style={{ color: 'var(--muted)', fontSize: '1rem', lineHeight: 1.6 }}>
                Transform technical logic and system prompts into high-fidelity visual architecture. Powered by Mermaid.js for industrial-grade system mapping.
              </p>
            </div>

            <OperatorPanel />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Editor Area */}
              <div>
                <div className="card p-0 overflow-hidden" style={{ background: 'var(--surface2)' }}>
                  <div className="flex items-center justify-between p-4 border-bottom" style={{ borderBottom: '1px solid var(--border)' }}>
                    <div className="flex items-center gap-2">
                       <Code2 size={14} className="text-[var(--muted)]" />
                       <h4 className="mono text-xs uppercase tracking-widest text-[var(--muted)]">Syntax_Editor</h4>
                    </div>
                    <button onClick={() => setInput('')} className="text-[var(--muted)] hover:text-red-500 transition-colors bg-transparent border-none cursor-pointer">
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Enter Mermaid syntax (graph TD, sequenceDiagram, etc.)..."
                    className="w-full h-[450px] p-6 bg-transparent border-none outline-none text-theme font-mono resize-none text-sm leading-relaxed"
                  />
                  <div className="p-4 bg-[var(--bg)] border-t border-[var(--border)] flex justify-between items-center">
                    <div className="text-xs mono text-[var(--muted)] uppercase">Status: {error ? 'SYNTAX_ERROR' : 'VALID'}</div>
                    <button onClick={handleCopy} className="btn-primary px-6 py-2 text-xs flex items-center gap-2 cursor-pointer">
                      {copied ? <Check size={12} /> : <Copy size={12} />} COPY_SYNTAX
                    </button>
                  </div>
                </div>
                {error && (
                  <div className="mt-4 p-4 bg-red-500/10 border border-red-500/30 text-red-500 text-xs mono">
                    {error}
                  </div>
                )}
              </div>

              {/* Preview Area */}
              <div>
                <div className="card p-0 overflow-hidden h-full flex flex-col" style={{ background: 'var(--surface2)', borderColor: !error ? 'var(--accent)' : 'var(--border)' }}>
                  <div className="flex items-center justify-between p-4 border-bottom" style={{ borderBottom: '1px solid var(--border)' }}>
                    <div className="flex items-center gap-2">
                       <Maximize2 size={14} className="text-[var(--accent)]" />
                       <h4 className="mono text-xs uppercase tracking-widest text-[var(--accent)]">Visual_Architecture</h4>
                    </div>
                  </div>
                  <div 
                    ref={previewRef}
                    className="flex-1 min-h-[400px] p-8 overflow-auto flex items-center justify-center transition-colors duration-200"
                    style={{ backgroundColor: theme === 'light' ? '#f8f9fa' : '#0d1117' }}
                  />
                  <div className="p-4 bg-[var(--bg)] border-t border-[var(--border)] flex justify-between items-center">
                    <div className="flex items-center gap-4 text-xs mono text-[var(--muted)]">
                       RENDERING_ENGINE: MERMAID_V10
                    </div>
                    <div className="flex items-center gap-2 text-[var(--muted)]">
                       <Sparkles size={12} />
                       <span className="text-[length:var(--text-small)] mono uppercase">High_Fidelity</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Educational Section for SEO */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
               {[
                 { title: 'System Mapping', text: 'Instantly visualize complex AI pipelines, database schemas, and software architectures with surgical precision.', icon: <Layout size={20} /> },
                 { title: 'Technical Sharing', text: 'Copy syntax directly into GitHub, Notion, or Obsidian. Perfect for technical documentation and developer outreach.', icon: <Share2 size={20} /> },
                 { title: 'Zero Payload', text: 'Lightweight CDN-based rendering ensures your diagram forge remains ultra-fast without heavy client-side bundles.', icon: <Zap size={20} /> }
               ].map((item, i) => (
                 <div key={i} className="card p-6 border-dashed" style={{ background: 'var(--bg)' }}>
                   <div className="text-[var(--accent)] mb-4">{item.icon}</div>
                   <h5 className="font-bold mb-2 text-sm">{item.title}</h5>
                   <p className="text-xs text-[var(--muted)] leading-relaxed">{item.text}</p>
                 </div>
               ))}
            </div>
          </div>
        </section>
            <section style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', padding: '5rem 0', marginTop: '4rem' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
            <span style={{ display: 'inline-block', width: '7px', height: '7px', borderRadius: '50%', background: 'var(--accent)', flexShrink: 0 }} />
            <span style={{ fontFamily: 'var(--font-syne), sans-serif', fontSize: 'var(--text-small)', letterSpacing: '0.25em', color: 'var(--accent)', textTransform: 'uppercase' }}>ABOUT_THIS_TOOL</span>
          </div>
          
          <h2 style={{ fontSize: 'clamp(1.5rem, 3.5vw, 2.2rem)', fontWeight: 700, marginBottom: '1.5rem', color: 'var(--text)', lineHeight: 1.2 }}>
            Mermaid Forge — Interactive Text-to-Diagram Compiler
          </h2>
          
          <p style={{ fontSize: '1.05rem', color: 'var(--text)', lineHeight: 1.8, marginBottom: '1.25rem', fontWeight: 500 }} className="font-sans">
            Mermaid Forge is an interactive visualization utility designed for developers and system architects. It compiles Mermaid markdown declarations into clean SVG diagrams client-side, enabling fast creation of flowcharts, sequence diagrams, class relationships, and Gantt tracking charts directly in your browser.
          </p>
          
          <p style={{ fontSize: '0.98rem', color: 'var(--muted)', lineHeight: 1.75, marginBottom: '2.5rem' }} className="font-sans">
            Visual system architectures are essential for technical communication and documentation. However, drawing diagrams manually is time-consuming and hard to maintain under git version control. By writing diagrams as code, developers can version-control, update, and render visual architectures dynamically, keeping documentation in sync with active repositories.
          </p>

          <h3 style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--text)', marginBottom: '1.25rem', fontFamily: 'var(--font-syne), sans-serif' }}>CORE_CAPABILITIES</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 260px), 1fr))', gap: '1.5rem', marginBottom: '3.5rem' }}>
            <div style={{ padding: '1.5rem', background: 'var(--surface2)', borderRadius: '8px', border: '1px solid var(--border)', minWidth: 0 }}>
              <div style={{ fontFamily: 'var(--font-syne), sans-serif', fontWeight: 600, color: 'var(--accent)', fontSize: 'var(--text-small)', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>SVG Compilation</div>
              <div style={{ color: 'var(--muted)', fontSize: '0.92rem', lineHeight: 1.65 }} className="font-sans">Generates vector SVG graphics that scale cleanly without pixelation on high-res screens.</div>
            </div>
            <div style={{ padding: '1.5rem', background: 'var(--surface2)', borderRadius: '8px', border: '1px solid var(--border)', minWidth: 0 }}>
              <div style={{ fontFamily: 'var(--font-syne), sans-serif', fontWeight: 600, color: 'var(--accent)', fontSize: 'var(--text-small)', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Syntax Validator</div>
              <div style={{ color: 'var(--muted)', fontSize: '0.92rem', lineHeight: 1.65 }} className="font-sans">Validates diagram declarations in real-time, highlighting syntax typos before compiling.</div>
            </div>
            <div style={{ padding: '1.5rem', background: 'var(--surface2)', borderRadius: '8px', border: '1px solid var(--border)', minWidth: 0 }}>
              <div style={{ fontFamily: 'var(--font-syne), sans-serif', fontWeight: 600, color: 'var(--accent)', fontSize: 'var(--text-small)', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Multi-Diagram Support</div>
              <div style={{ color: 'var(--muted)', fontSize: '0.92rem', lineHeight: 1.65 }} className="font-sans">Supports Flowcharts, Sequence Diagrams, ERDs, and Gantt charts from a single compiler.</div>
            </div>
            <div style={{ padding: '1.5rem', background: 'var(--surface2)', borderRadius: '8px', border: '1px solid var(--border)', minWidth: 0 }}>
              <div style={{ fontFamily: 'var(--font-syne), sans-serif', fontWeight: 600, color: 'var(--accent)', fontSize: 'var(--text-small)', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Git Integration</div>
              <div style={{ color: 'var(--muted)', fontSize: '0.92rem', lineHeight: 1.65 }} className="font-sans">Diagram definitions are plain text, making them ideal for version control commits.</div>
            </div>
          </div>

          <div style={{ marginBottom: '3rem', borderLeft: '3px solid var(--border)', paddingLeft: '1.5rem' }}>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 600, color: 'var(--text)', marginBottom: '1rem' }}>Diagrams-as-Code: Version Control and Documentation</h3>
            <p style={{ fontSize: '0.98rem', color: 'var(--muted)', lineHeight: 1.8 }} className="font-sans">
              Traditional image files (PNG/JPEG) are binary blobs, making it impossible to track changes or review diffs in git commits. Mermaid diagrams-as-code solves this by representing visuals as structured markdown. A developer can modify a node connection in a text file, submit a pull request, and reviewers can see the exact line change. This ensures that architectural documentation stays up-to-date alongside code modifications.
            </p>
          </div>
          <div style={{ marginBottom: '3rem', borderLeft: '3px solid var(--border)', paddingLeft: '1.5rem' }}>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 600, color: 'var(--text)', marginBottom: '1rem' }}>Architectural Diagram Best Practices and Layouts</h3>
            <p style={{ fontSize: '0.98rem', color: 'var(--muted)', lineHeight: 1.8 }} className="font-sans">
              To maintain readability in complex diagrams, follow logical layout heuristics. Use top-down flows (<code>flowchart TD</code>) for linear processes, and left-to-right (<code>flowchart LR</code>) for sequential service integrations. Group related services using subgraphs. Avoid crossing lines by keeping nodes modular, and keep text labels inside nodes short and descriptive. Quote any labels containing special characters to prevent rendering syntax errors.
            </p>
          </div>

          <div style={{ marginBottom: '3rem' }}>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 600, color: 'var(--text)', marginBottom: '1rem' }}>Worked Architecture Scenarios You Can Paste Into the Editor</h3>
            <p style={{ fontSize: '0.98rem', color: 'var(--muted)', lineHeight: 1.8, marginBottom: '1.25rem' }} className="font-sans">
              Practitioners rarely start from a blank canvas. Below are three production-oriented patterns—for data engineering, BI security, and automated workflow recovery—that demonstrate how to structure subgraphs, directional edges, and failure paths cleanly.
            </p>

            <div style={{ display: 'grid', gap: '1.25rem', marginBottom: '2rem' }}>
              <div style={{ padding: '1.5rem', background: 'var(--surface2)', borderRadius: '8px', border: '1px solid var(--border)' }}>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.5rem' }}>
                  Scenario 1: Microsoft Fabric Medallion Lakehouse Lineage (flowchart LR)
                </h4>
                <p style={{ fontSize: '0.94rem', color: 'var(--muted)', lineHeight: 1.7, marginBottom: '0.75rem' }}>
                  When documenting an enterprise Lakehouse, separate raw landing zones from conformed Silver Delta tables and Gold star schemas. Using <code>subgraph</code> blocks clarifies where schema enforcement and V-Order compaction occur, and helps reviewers spot whether Power BI Direct Lake is reading from Gold rather than accidentally hitting Bronze. Pair this pattern with our <Link href="/knowledge/microsoft-fabric" style={{ color: 'var(--accent)' }}>Microsoft Fabric architecture track</Link>.
                </p>
                <pre style={{ padding: '0.85rem 1rem', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: '6px', overflowX: 'auto', fontSize: '0.82rem', color: 'var(--text)' }}>
{`flowchart LR
  SRC["ERP & APIs"] --> BRZ["Bronze: Raw Delta"]
  BRZ -->|"PySpark Dedupe + Schema Gate"| SLV["Silver: Conformed Entities"]
  SLV -->|"Star Schema + V-Order"| GLD["Gold: Fact & Dim Tables"]
  GLD -->|"Direct Lake Framing"| PBI["Power BI Semantic Model"]`}
                </pre>
              </div>

              <div style={{ padding: '1.5rem', background: 'var(--surface2)', borderRadius: '8px', border: '1px solid var(--border)' }}>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.5rem' }}>
                  Scenario 2: Request-Time Auth &amp; Row-Level Security Sequence (sequenceDiagram)
                </h4>
                <p style={{ fontSize: '0.94rem', color: 'var(--muted)', lineHeight: 1.7, marginBottom: '0.75rem' }}>
                  Flowcharts obscure temporal order. Whenever an architecture depends on token exchange, cache lookup, or RLS predicate evaluation, switch to a <code>sequenceDiagram</code> so security reviewers can audit every trust boundary and fallback path. See <Link href="/trust/security" style={{ color: 'var(--accent)' }}>security practices</Link> and <Link href="/knowledge/rfc/002-execution-chains" style={{ color: 'var(--accent)' }}>execution chain RFCs</Link> for related boundary patterns.
                </p>
                <pre style={{ padding: '0.85rem 1rem', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: '6px', overflowX: 'auto', fontSize: '0.82rem', color: 'var(--text)' }}>
{`sequenceDiagram
  participant U as Analyst
  participant P as Semantic Model
  participant D as Warehouse RLS
  U->>P: Query KPI (Bearer Token)
  P->>D: Evaluate USERPRINCIPALNAME()
  D-->>P: Filtered Region Rows
  P-->>U: Rendered Visual Aggregate`}
                </pre>
              </div>

              <div style={{ padding: '1.5rem', background: 'var(--surface2)', borderRadius: '8px', border: '1px solid var(--border)' }}>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.5rem' }}>
                  Scenario 3: Idempotent ETL Retry &amp; Quarantine State Machine (stateDiagram-v2)
                </h4>
                <p style={{ fontSize: '0.94rem', color: 'var(--muted)', lineHeight: 1.7, marginBottom: '0.75rem' }}>
                  Automated MIS and <Link href="/knowledge/automation" style={{ color: 'var(--accent)' }}>n8n / Python pipelines</Link> need explicit failure states so partial CSVs never overwrite yesterday&apos;s clean Gold tables. Modeling states explicitly forces teams to define quarantine alerts before deployment.
                </p>
                <pre style={{ padding: '0.85rem 1rem', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: '6px', overflowX: 'auto', fontSize: '0.82rem', color: 'var(--text)' }}>
{`stateDiagram-v2
  [*] --> Ingested
  Ingested --> Validated: Schema & Null Check Pass
  Ingested --> Quarantined: Schema Drift Detected
  Validated --> Published: Atomic Table Swap
  Quarantined --> [*]`}
                </pre>
              </div>
            </div>
          </div>

          <div style={{ marginBottom: '3rem', borderLeft: '3px solid var(--accent)', paddingLeft: '1.5rem' }}>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 600, color: 'var(--text)', marginBottom: '1rem' }}>Local-First Privacy, Strict Security Mode, and Ecosystem Links</h3>
            <p style={{ fontSize: '0.98rem', color: 'var(--muted)', lineHeight: 1.8, marginBottom: '0.75rem' }} className="font-sans">
              Mermaid Forge compiles your diagram syntax entirely inside your browser using <code>securityLevel: &apos;strict&apos;</code> and <code>htmlLabels: false</code>, preventing arbitrary HTML or script injection inside SVG node labels. Your diagram text is persisted locally in your browser via <code>useSurgicalPersistence</code> rather than transmitted to a third-party diagramming SaaS.
            </p>
            <p style={{ fontSize: '0.98rem', color: 'var(--muted)', lineHeight: 1.8 }} className="font-sans">
              Combine Mermaid Forge with our broader engineering toolkit: profile sensitive spreadsheets locally in <Link href="/tools/open-mis" style={{ color: 'var(--accent)' }}>Nexdial OpenMIS</Link>, model automation payback in the <Link href="/tools/bi-roi-calculator" style={{ color: 'var(--accent)' }}>BI ROI Calculator</Link>, inspect dated product evidence in the <Link href="/products/engineering" style={{ color: 'var(--accent)' }}>engineering ecosystem</Link>, or review our <Link href="/knowledge/architecture" style={{ color: 'var(--accent)' }}>architecture guides</Link>, <Link href="/knowledge/standards" style={{ color: 'var(--accent)' }}>engineering standards</Link>, and <Link href="/portfolio" style={{ color: 'var(--accent)' }}>project portfolio</Link>.
            </p>
          </div>

          <div style={{ marginBottom: '3rem', borderLeft: '3px solid var(--border)', paddingLeft: '1.5rem' }}>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 600, color: 'var(--text)', marginBottom: '1rem' }}>Reviewing Diagrams in Pull Requests &amp; Avoiding Rendering Pitfalls</h3>
            <p style={{ fontSize: '0.98rem', color: 'var(--muted)', lineHeight: 1.8, marginBottom: '0.75rem' }} className="font-sans">
              When teams embed Mermaid blocks inside repository READMEs, RFCs, or architecture decision records, subtle syntax differences across renderers can break previews. Always quote node labels that contain parentheses, colons, slashes, or brackets—writing <code>A[&quot;Ingest (CSV/JSON)&quot;]</code> instead of unquoted brackets—so GitHub, Notion, and Mermaid v10 parse the label identically.
            </p>
            <p style={{ fontSize: '0.98rem', color: 'var(--muted)', lineHeight: 1.8, marginBottom: '0.75rem' }} className="font-sans">
              Keep each diagram focused on a single architectural question. If a flowchart exceeds 18–20 nodes, split it into an overview diagram showing system boundaries and separate detail diagrams for ingestion, transformation, and serving. This keeps diffs readable during code review and prevents horizontal scrollbars in documentation portals.
            </p>
            <p style={{ fontSize: '0.98rem', color: 'var(--muted)', lineHeight: 1.8 }} className="font-sans">
              For data platform teams, pairing a <Link href="/knowledge/sql" style={{ color: 'var(--accent)' }}>SQL lineage diagram</Link> or <Link href="/knowledge/power-bi" style={{ color: 'var(--accent)' }}>Power BI star schema</Link> with a <Link href="/knowledge/data-quality" style={{ color: 'var(--accent)' }}>quarantine state machine</Link> makes onboarding significantly faster. New engineers can trace where raw extracts land, where validation gates run, and which downstream tables feed executive KPIs without hunting through dozens of notebooks. Need a scoped architecture review? Start in the <Link href="/project-planner" style={{ color: 'var(--accent)' }}>Project Planner</Link>.
            </p>
          </div>

          <h3 style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--text)', marginTop: '4rem', marginBottom: '2rem' }}>Frequently Asked Questions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginBottom: '1rem' }}>
            <div style={{ paddingBottom: '1.5rem', borderBottom: '1px solid var(--border)' }}>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.75rem', display: 'flex', gap: '0.5rem' }}>
                <span style={{ color: 'var(--accent)' }} className="mono">Q1:</span> What is Mermaid and how does text-to-diagram work?
              </h4>
              <p style={{ fontSize: '0.96rem', color: 'var(--muted)', lineHeight: 1.7, paddingLeft: '1.5rem' }} className="font-sans">
                Mermaid is a Javascript-based diagramming and charting tool that uses Markdown-inspired text definitions to generate diagrams. The compiler reads your text layout definitions, calculates node coordinates, and renders an SVG image dynamically inside the web page DOM.
              </p>
            </div>
            <div style={{ paddingBottom: '1.5rem', borderBottom: '1px solid var(--border)' }}>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.75rem', display: 'flex', gap: '0.5rem' }}>
                <span style={{ color: 'var(--accent)' }} className="mono">Q2:</span> How do I render Mermaid diagrams on my personal site?
              </h4>
              <p style={{ fontSize: '0.96rem', color: 'var(--muted)', lineHeight: 1.7, paddingLeft: '1.5rem' }} className="font-sans">
                You can embed Mermaid by importing the library via npm or CDN, initializing it on page load, and wrapping your diagram code inside a `&lt;div className="mermaid"&gt;` tag. On page load, the library parses these tags and replaces the text declarations with compiled SVG drawings.
              </p>
            </div>
            <div style={{ paddingBottom: '1.5rem', borderBottom: '1px solid var(--border)' }}>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.75rem', display: 'flex', gap: '0.5rem' }}>
                <span style={{ color: 'var(--accent)' }} className="mono">Q3:</span> What is the best way to handle layout sizing in SVGs?
              </h4>
              <p style={{ fontSize: '0.96rem', color: 'var(--muted)', lineHeight: 1.7, paddingLeft: '1.5rem' }} className="font-sans">
                Configure your Mermaid options to enable responsive scaling by setting `startOnLoad` to true and adjusting container CSS rules. Ensure that the parent container has a defined width and handles overflow correctly to prevent diagram layouts from shifting adjacent page elements.
              </p>
            </div>
            <div style={{ paddingBottom: '1.5rem', borderBottom: '1px solid var(--border)' }}>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.75rem', display: 'flex', gap: '0.5rem' }}>
                <span style={{ color: 'var(--accent)' }} className="mono">Q4:</span> How do I embed Mermaid diagrams into Next.js applications?
              </h4>
              <p style={{ fontSize: '0.96rem', color: 'var(--muted)', lineHeight: 1.7, paddingLeft: '1.5rem' }} className="font-sans">
                You can render Mermaid diagrams in Next.js by importing the Mermaid library client-side and initializing it inside a `useEffect` hook: `mermaid.initialize({'{'} startOnLoad: true {'}'});`. Once initialized, it will automatically compile any `&lt;div class="mermaid"&gt;` tags on your page.
              </p>
            </div>
          </div>
        </div>
      </section>
      </main>

      <Footer />

    </div>
  );
}
