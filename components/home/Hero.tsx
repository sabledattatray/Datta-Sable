import HomeGraphic from './HomeGraphic';
import { Database, Code2, Workflow } from 'lucide-react';
import type { ConsultingProfile } from '@/lib/consulting-profile';
import BusinessLink from './BusinessLink';
import HeroDashboard from './HeroDashboard';
import styles from './Hero.module.css';

export default function Hero({ profile }: { profile: ConsultingProfile }) {
  return <section className={styles.hero} aria-labelledby="home-hero-title"><div className={styles.layout}>
    <div className={styles.copy}>
      <div className={styles.eyebrow}>INDEPENDENT CONSULTANT · FULL-STACK ENGINEER</div>
      <h1 id="home-hero-title">{['Technology that moves your business forward.', 'Web applications. Clearer business data.'].includes(profile.heading) ? <>Web applications.<br /><em>Clearer business data.</em></> : profile.heading}</h1>
      <p className={styles.introduction}>{profile.introduction}</p>
      <div className={styles.actions}>
        <BusinessLink href="/contact" event="project_cta_click" location="home_hero" className={styles.primary}>Discuss Your Project</BusinessLink>
        <BusinessLink href="#selected-work" event="portfolio_project_view" location="home_hero" className={styles.secondary}>View Selected Work</BusinessLink>
      </div>
      {profile.available && <p className={styles.availability}><span aria-hidden="true" />{profile.availability}</p>}
      <p className={styles.trust}>10+ years in BI, MIS & analytics · Based in India · Working globally</p>

    </div>
    <div className={styles.visual}><HeroDashboard /><p className={styles.visualCaption}>A working example of business intelligence.<br /><span>Interactive Clarity preview · Simulated data</span></p></div>
  </div><div className={styles.proofRow}><div className={styles.proofIntro}><span className={styles.proofEyebrow}>EXPLORE THE WORK</span><h2>Working products. Evidence you can explore.</h2><div className={styles.expertise}><span><Code2 size={15} /> Web applications</span><span><Database size={15} /> Business intelligence</span><span><Workflow size={15} /> Automation</span></div></div><div className={styles.workTeasers}>{[{ image: 'fabric-workbench', title: 'Fabric Master', href: '/portfolio/fabric-master', label: 'Learning platform' }, { image: 'web-applications', title: 'QuickWorld', href: '/portfolio/quick-world-logistics', label: 'Client project · Ongoing' }].map(item => <BusinessLink key={item.title} href={item.href} event="portfolio_project_view" location="home_hero"><HomeGraphic src={`/images/home/${item.image}-640.webp`} alt="" width={640} height={405} sizes="(max-width: 900px) 40vw, 22vw" /><span><strong>{item.title}<span aria-hidden="true">↗</span></strong><small>{item.label}</small></span></BusinessLink>)}</div></div></section>;
}
