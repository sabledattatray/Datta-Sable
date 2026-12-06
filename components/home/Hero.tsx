import HomeGraphic from './HomeGraphic';
import { Database, Code2, Workflow } from 'lucide-react';
import type { ConsultingProfile } from '@/lib/consulting-profile';
import BusinessLink from './BusinessLink';

import styles from './Hero.module.css';

export default function Hero({ profile }: { profile: ConsultingProfile }) {
  return <section className={styles.hero} aria-labelledby="home-hero-title"><div className={styles.layout}>
    <div className={styles.copy}>
      <div className={styles.eyebrow}>INDEPENDENT BI, DATA ENGINEERING & AUTOMATION CONSULTANT</div>
      <h1 id="home-hero-title">{['Technology that moves your business forward.', 'Web applications. Clearer business data.', 'Engineering Data. Building Intelligence.'].includes(profile.heading) ? <>Engineering Data.<br /><em>Building Intelligence.</em></> : profile.heading}</h1>
      <p className={styles.introduction}>{profile.introduction}</p>
      <div className={styles.actions}>
        <BusinessLink href="#selected-work" event="portfolio_project_view" location="home_hero" className={styles.primary}>Explore My Work</BusinessLink>
        <BusinessLink href="/contact" event="project_cta_click" location="home_hero" className={styles.secondary}>Discuss a Project</BusinessLink>
      </div>
      {profile.available && <p className={styles.availability}><span aria-hidden="true" />{profile.availability}</p>}
      <p className={styles.trust}>10+ years in BI, MIS & analytics · Based in India · Working globally</p>

    </div>
    <div className={styles.visual}><HomeGraphic src="/images/home/hero-architecture-hd.webp" alt="End-to-end data engineering, lakehouse, semantic modeling, and BI analytics architecture" width={2400} height={1520} priority unoptimized sizes="(max-width: 900px) 90vw, 45vw" /><p className={styles.visualCaption}>End-to-end data &amp; BI architecture.<br /><span>Ingestion · Lakehouse · Semantic model · Executive KPIs</span></p></div>
  </div><div className={styles.proofRow}><div className={styles.proofIntro}><span className={styles.proofEyebrow}>EXPLORE THE WORK</span><h2>Working products. Evidence you can explore.</h2><div className={styles.expertise}><span><Code2 size={15} /> Web applications</span><span><Database size={15} /> Business intelligence</span><span><Workflow size={15} /> Automation</span></div></div><div className={styles.workTeasers}>{[{ image: 'fabric-workbench', title: 'Fabric Master', href: '/portfolio/fabric-master', label: 'Learning platform' }, { image: 'web-applications', title: 'QuickWorld', href: '/portfolio/quick-world-logistics', label: 'Client project · Ongoing' }].map(item => <BusinessLink key={item.title} href={item.href} event="portfolio_project_view" location="home_hero"><HomeGraphic src={`/images/home/${item.image}-640.webp`} alt="" width={640} height={405} sizes="(max-width: 900px) 40vw, 22vw" /><span><strong>{item.title}<span aria-hidden="true">↗</span></strong><small>{item.label}</small></span></BusinessLink>)}</div></div></section>;
}
