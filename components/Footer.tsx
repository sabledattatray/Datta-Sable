import Link from 'next/link';
import BrandLockup from './BrandLockup';
import CookiePreferencesButton from './CookiePreferencesButton';
import AdvertisingPreferencesButton from './AdvertisingPreferencesButton';
import styles from './Footer.module.css';

const groups = [
  { title: 'Services', links: [['Web Development', '/services/web-solutions'], ['Business Intelligence', '/services/dashboards'], ['Data Engineering', '/services/consulting'], ['Automation', '/services/automation'], ['Consulting', '/services/consulting'], ['Pricing & Engagements', '/pricing']] },
  { title: 'Work', links: [['Portfolio', '/portfolio'], ['Case Studies', '/portfolio/fabric-master'], ['Products', '/products'], ['Dashboard Projects', '/dashboards'], ['GitHub', 'https://github.com/sabledattatray']] },
  { title: 'Resources', links: [['Blog', '/blog'], ['Knowledge Hub', '/knowledge'], ['Workspace & Tools', '/tools'], ['Start Here', '/start-here'], ['Newsletter', '/#newsletter'], ['Certifications', '/certification'], ['Sitemap', '/sitemap']] },
  { title: 'Connect', links: [['Email', 'mailto:info@dattasable.com'], ['LinkedIn', 'https://www.linkedin.com/in/dattasable/'], ['WhatsApp', 'https://wa.me/918010803756'], ['Contact', '/contact'], ['About', '/about']] },
];
export default function Footer() {
  return <footer className={styles.footer}>
    <div className={styles.main}><div className={styles.brand}><Link href="/" aria-label="Datta Sable — Home"><BrandLockup /></Link><p>Independent technology consulting, web applications, business intelligence and automation.</p><span>Mumbai, India · Working globally</span><a href="mailto:info@dattasable.com">info@dattasable.com</a></div>
      {groups.map(group => <nav key={group.title} aria-label={`${group.title} footer links`}><h2>{group.title}</h2><ul>{group.links.map(([label, href]) => <li key={label}><Link href={href} target={href.startsWith('https:') ? '_blank' : undefined} rel={href.startsWith('https:') ? 'noopener noreferrer' : undefined}>{label}</Link></li>)}</ul></nav>)}
    </div>
    <p className={styles.notice}>Independent technology practice. Not affiliated with the CodedThemes/AppSeed “Datta Able” admin dashboard template.</p>
    <div className={styles.bottom}><p>© {new Date().getFullYear()} Datta Sable. All rights reserved.</p><nav aria-label="Legal and privacy"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/refund-policy">Refund policy</Link><Link href="/delivery-policy">Delivery policy</Link><Link href="/editorial-policy">Editorial policy</Link><Link href="/disclaimer">Disclaimer</Link><Link href="/cookies">Cookies</Link><CookiePreferencesButton /><AdvertisingPreferencesButton /></nav></div>
  </footer>;
}
