import { Rss, UsersRound, Code2, BarChart3, Database, Workflow, MessagesSquare, Banknote, BriefcaseBusiness, FileSearch, FlaskConical, Library, Search, Newspaper, GraduationCap, Map, Mail, Phone, ShieldCheck, Lock, Accessibility, FileText, RotateCcw, Truck, PenLine, Info, Cookie, User, Layers, Package, BookOpen, Compass, Network, type LucideIcon } from 'lucide-react';
import Link from 'next/link';
import BrandLockup from './BrandLockup';
import CookiePreferencesButton from './CookiePreferencesButton';
import AdvertisingPreferencesButton from './AdvertisingPreferencesButton';
import styles from './Footer.module.css';

const groups = [
  { title: 'Services', links: [['Web Development', '/services/web-solutions'], ['Business Intelligence', '/services/dashboards'], ['Data Engineering', '/services/consulting'], ['Automation', '/services/automation'], ['Consulting', '/services/consulting'], ['Pricing & Engagements', '/pricing']] },
  { title: 'Work', links: [['Portfolio', '/portfolio'], ['Case Studies', '/portfolio/fabric-master'], ['Products', '/products'], ['Dashboard Projects', '/dashboards'], ['GitHub', 'https://github.com/sabledattatray']] },
  { title: 'Resources', links: [['Research', '/research'], ['Publications', '/publications'], ['Engineering labs', '/labs'], ['Open source', '/open-source'], ['Search', '/search'], ['Blog', '/blog'], ['RSS feed', '/rss.xml'], ['Knowledge Hub', '/knowledge'], ['Workspace & Tools', '/tools'], ['Start Here', '/start-here'], ['Newsletter', '/#newsletter'], ['Certifications', '/certification'], ['Sitemap', '/sitemap']] },
  { title: 'Connect', links: [['Email', 'mailto:info@dattasable.com'], ['LinkedIn', 'https://www.linkedin.com/in/dattasable/'], ['WhatsApp', 'https://wa.me/918010803756'], ['Contact', '/contact'], ['About', '/about'], ['Fabric Community', 'https://community.fabric.microsoft.com/users/sabledattatray/1594798']] },
];
const linkIcons: Record<string, LucideIcon> = {
  'Web Development': Code2, 'Business Intelligence': BarChart3, 'Data Engineering': Database,
  Automation: Workflow, Consulting: MessagesSquare, 'Pricing & Engagements': Banknote,
  Portfolio: BriefcaseBusiness, 'Case Studies': FileSearch, Products: Package, 'Dashboard Projects': BarChart3,
  GitHub: Code2, Research: FlaskConical, Publications: Library, 'Engineering labs': FlaskConical,
  'Open source': Layers, Search, Blog: Newspaper, 'Knowledge Hub': BookOpen,
  'Workspace & Tools': Workflow, 'Start Here': Compass, Newsletter: Mail,
  Certifications: GraduationCap, Sitemap: Map, Email: Mail, LinkedIn: Network,
  WhatsApp: Phone, Contact: MessagesSquare, About: User,
  'RSS feed': Rss, 'Fabric Community': UsersRound,
  'Trust center': ShieldCheck, Security: Lock, Accessibility, Privacy: ShieldCheck,
  Terms: FileText, 'Refund policy': RotateCcw, 'Delivery policy': Truck,
  'Editorial policy': PenLine, Disclaimer: Info, Cookies: Cookie,
};
function FooterLink({ label, href }: { label: string; href: string }) {
  const Icon = linkIcons[label] || FileText;
  return <Link href={href} className={styles.menuLink} target={href.startsWith('https:') ? '_blank' : undefined} rel={href.startsWith('https:') ? 'noopener noreferrer' : undefined}><Icon size={16} strokeWidth={1.6} aria-hidden="true" /><span>{label}</span></Link>;
}
const policies = [['Trust center','/trust'],['Security','/trust/security'],['Accessibility','/trust/accessibility'],['Privacy','/privacy'],['Terms','/terms'],['Refund policy','/refund-policy'],['Delivery policy','/delivery-policy'],['Editorial policy','/editorial-policy'],['Disclaimer','/disclaimer'],['Cookies','/cookies']];
export default function Footer() {
  return <footer className={styles.footer}>
    <div className={styles.inner}>
      <div className={styles.main}>
        <div className={styles.brand}>
          <Link href="/" title="Datta Sable — Home"><BrandLockup variant="footer" /></Link>
          <p>Independent technology consulting, web applications, business intelligence and automation.</p>
          <span className={styles.locationPill}><span className={styles.locationDot} aria-hidden="true" />Mumbai, India · Working globally</span>
          <a href="mailto:info@dattasable.com" className={styles.brandEmail}><Mail size={15} strokeWidth={1.75} aria-hidden="true" /><span>info@dattasable.com</span></a>
        </div>
        {groups.map(group => <nav key={group.title} data-group={group.title} aria-label={`${group.title} footer links`}><h2>{group.title}</h2><ul>{group.links.map(([label, href]) => <li key={label}><FooterLink label={label} href={href} /></li>)}</ul></nav>)}
      </div>
      <p className={styles.notice}>Independent technology practice. Not affiliated with the CodedThemes/AppSeed “Datta Able” admin dashboard template.</p>
      <div className={styles.bottom}><p>© {new Date().getFullYear()} Datta Sable. All rights reserved.</p><nav aria-label="Legal and privacy">{policies.map(([label, href]) => <FooterLink key={label} label={label} href={href} />)}<CookiePreferencesButton /><AdvertisingPreferencesButton /></nav></div>
    </div>
  </footer>;
}
