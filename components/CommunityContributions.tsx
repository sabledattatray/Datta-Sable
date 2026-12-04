import { ArrowUpRight, BookOpen, Network } from 'lucide-react';
import Image from 'next/image';
import { fabricCommunity as contribution } from '@/lib/community-contributions';
import styles from './CommunityContributions.module.css';

export default function CommunityContributions({ compact = false }: { compact?: boolean }) {
  return <section className={`${styles.section} ${compact ? styles.compact : ''}`} aria-label="Microsoft Fabric Community contributions">
    <div className={styles.intro}><span className={styles.eyebrow}><BookOpen size={15} aria-hidden="true" /> COMMUNITY CONTRIBUTIONS</span>
      <h2>{compact ? 'Published on Microsoft Fabric Community.' : 'Sharing practical knowledge with the Microsoft Fabric Community.'}</h2>
      {!compact && <p>I contribute independent perspectives on business intelligence, data architecture and AI, connecting technical ideas with practical business questions.</p>}
      {!compact && <a className={styles.profile} href={contribution.profileUrl} target="_blank" rel="noopener noreferrer">View my community profile <ArrowUpRight size={16} aria-hidden="true" /></a>}
    </div>
    <article className={styles.article}><div className={styles.brand}><Image src="/images/brands/microsoft-fabric.svg" alt="" width={36} height={36} /><span>Microsoft Fabric<span>Community contribution</span></span></div><div className={styles.meta}><span>Published · {contribution.publication}</span><time dateTime={contribution.publishedAt}>3 December 2026</time></div>
      <h3><a href={contribution.articleUrl} target="_blank" rel="noopener noreferrer">{contribution.title}<ArrowUpRight size={19} aria-hidden="true" /></a></h3>
      {!compact && <><p>An architectural exploration of governed enterprise analytics, using a fictional financial-services collections scenario to connect semantic models, Fabric IQ and MCP.</p><div className={styles.topics}><Network size={17} aria-hidden="true" /><span>Power BI semantic models</span><i aria-hidden="true">→</i><span>Fabric IQ</span><i aria-hidden="true">→</i><span>AI agents & MCP</span></div></>}
      <a className={styles.read} href={contribution.articleUrl} target="_blank" rel="noopener noreferrer">Read on Microsoft Fabric Community <ArrowUpRight size={16} aria-hidden="true" /></a>
    </article>
  </section>;
}
