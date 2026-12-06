import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Calculator, Cpu, Layers, Sparkles, Terminal } from 'lucide-react';
import { productEvidence } from '@/lib/product-evidence';
import styles from './ConsultingHome.module.css';

const fabricTools = [
  { label: 'Capacity Wizard', href: 'https://fabric.dattasable.com/wizard', icon: Calculator },
  { label: 'Cost Calculator', href: 'https://fabric.dattasable.com/cost-calculator', icon: Sparkles },
  { label: 'Architecture Planner', href: 'https://fabric.dattasable.com/architecture/planner', icon: Layers },
  { label: 'Spark CU Estimator', href: 'https://fabric.dattasable.com/spark-estimator', icon: Cpu },
  { label: 'Workspace', href: 'https://fabric.dattasable.com/workspace', icon: Terminal },
];

export default function EngineeringProducts() {
  return (
    <section className={styles.section} aria-labelledby="featured-products">
      <div className={styles.headingRow}>
        <header className={styles.heading}>
          <span className={styles.eyebrow}>PRODUCTS / ENGINEERING</span>
          <h2 id="featured-products">Working tools. Visible assumptions.</h2>
          <p>Independent platforms with live interactive workspaces, source links, and explicit assumptions.</p>
        </header>
        <Link href="/products/engineering">Compare engineering products</Link>
      </div>
      <div className={styles.workGrid}>
        {productEvidence.map(p => {
          const isFabric = p.slug === 'fabric-master';
          return (
            <article className={styles.productCard} key={p.slug}>
              <div className={styles.productMedia}>
                <Image
                  src={p.image}
                  alt={`${p.name} application screen, captured ${p.screenshotDate}`}
                  width={1200}
                  height={760}
                  sizes="(max-width: 760px) 90vw, 45vw"
                />
                <span className={styles.productLiveBadge}>
                  <span className={styles.badgeDot} aria-hidden="true" />
                  {isFabric ? 'LIVE · fabric.dattasable.com' : 'LIVE · excel.dattasable.com'}
                </span>
              </div>
              <div className={styles.projectBody}>
                <span className={styles.eyebrow}>{p.technology}</span>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                {isFabric && (
                  <div className={styles.productTools} aria-label="Fabric Master interactive tools">
                    <span className={styles.productToolsLabel}>LAUNCH INTERACTIVE WORKSPACES</span>
                    <div className={styles.productToolChips}>
                      {fabricTools.map(({ label, href, icon: Icon }) => (
                        <a
                          key={href}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.toolChip}
                        >
                          <Icon size={13} aria-hidden="true" />
                          <span>{label}</span>
                          <ArrowUpRight size={12} aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
                <ul className={styles.productCapabilities}>
                  {p.capabilities.map(cap => <li key={cap}>{cap}</li>)}
                </ul>
                <p className={styles.productMeta}>
                  {p.maturity} · Reviewed {p.checkedAt} · Screenshot {p.screenshotDate}
                </p>
                <div className={styles.productActions}>
                  <a href={p.live} target="_blank" rel="noopener noreferrer" className={styles.productPrimary}>
                    <span>Open {p.name}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                  <Link href={p.caseStudy} className={styles.productSecondary}>Case study</Link>
                  <Link href="/products/engineering" className={styles.productSecondary}>Assumptions</Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
