import Image from 'next/image';
import HomeGraphic from './HomeGraphic';
import { Database, Code2, Workflow } from 'lucide-react';
import type { ConsultingProfile } from '@/lib/consulting-profile';
import BusinessLink from './BusinessLink';
import Typography from '@/components/ui/Typography';

import styles from './Hero.module.css';

export default function Hero({ profile }: { profile: ConsultingProfile }) {
  return <section className={styles.hero} aria-labelledby="home-hero-title"><div className={styles.layout}>
    <div className={styles.copy}>
      <Typography variant="Eyebrow" as="div" className={styles.eyebrow}>INDEPENDENT BI, DATA ENGINEERING & AUTOMATION CONSULTANT</Typography>
      <h1 id="home-hero-title">{['Technology that moves your business forward.', 'Web applications. Clearer business data.', 'Engineering Data. Building Intelligence.'].includes(profile.heading) ? <>Engineering Data.<br /><em>Building Intelligence.</em></> : profile.heading}</h1>
      <p className={styles.introduction}>{profile.introduction}</p>
      <div className={styles.actions}>
        <BusinessLink href="#selected-work" event="portfolio_project_view" location="home_hero" className={styles.primary}>Explore My Work</BusinessLink>
        <BusinessLink href="/contact" event="project_cta_click" location="home_hero" className={styles.secondary}>Discuss a Project</BusinessLink>
      </div>
      {profile.available && <p className={styles.availability}><span aria-hidden="true" />{profile.availability}</p>}
      <p className={styles.trust}>10+ years in BI, MIS & analytics · Based in India · Working globally</p>

    </div>
    <div className={styles.visual}><Image src="/images/home/datta-sable-hero-analytics.png" alt="Datta Sable presenting his work" width={1470} height={1070} priority sizes="(max-width: 900px) 100vw, 48vw" /></div>
  </div><div className={styles.proofRow}><div className={styles.proofIntro}><span className={styles.proofEyebrow}>EXPLORE THE WORK</span><h2>Working products. Evidence you can explore.</h2><div className={styles.expertise}><span><Code2 size={15} /> Web applications</span><span><Database size={15} /> Business intelligence</span><span><Workflow size={15} /> Automation</span></div></div><div className={styles.workTeasers}>{[{ image: 'fabric-workbench', title: 'Fabric Master', href: '/portfolio/fabric-master', label: 'Learning platform' }, { image: 'web-applications', title: 'QuickWorld', href: '/portfolio/quick-world-logistics', label: 'Client project · Ongoing' }].map(item => <BusinessLink key={item.title} href={item.href} event="portfolio_project_view" location="home_hero"><HomeGraphic src={`/images/home/${item.image}-640.webp`} alt="" width={640} height={405} sizes="(max-width: 900px) 40vw, 22vw" /><span><strong>{item.title}<span aria-hidden="true">↗</span></strong><small>{item.label}</small></span></BusinessLink>)}</div></div></section>;
}
