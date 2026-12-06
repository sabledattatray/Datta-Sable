'use client';

import { useContext, useEffect, useRef, useState } from 'react';
import { EbookNavigation } from './Providers';
import Link from 'next/link';
import LibraryEntryLink from './LibraryEntryLink';
import { usePathname } from 'next/navigation';
import { SessionContext, signOut } from 'next-auth/react';
import { ArrowUpRight, ArrowRight, ChevronDown, Menu, Plus, User, X } from 'lucide-react';
import BrandLockup from './BrandLockup';
import MegaMenuArt from './MegaMenuArt';
import ThemeToggle from './ThemeToggle';
import HeaderAccount from './HeaderAccount';
import TopAnnouncementBar from './TopAnnouncementBar';
import { navLinks as baseNavLinks, megaMenuData } from './navigationData';
import styles from './Navbar.module.css';
import { trackBusinessEvent } from '@/lib/conversion-events';

type Destination = { title: string; desc: string; href: string; icon: React.ReactNode };
type NavigationGroup = { featured: { title: string; desc: string; href: string }; items: Destination[] };
const baseGroups = megaMenuData as Record<string, NavigationGroup>;
const introductions: Record<string, { title: string; desc: string }> = {
  Work: { title: 'Real products. Practical engineering.', desc: 'Explore the systems, decisions and source code behind the work.' },
  Products: { title: 'Built to be useful.', desc: 'Independent platforms and practical digital resources.' },
  Resources: { title: 'Ideas worth building on.', desc: 'The technical publication, tools and learning pathways, in one place.' },
  About: { title: 'Independent by design.', desc: 'Work directly with the person building your solution.' },
  Services: { title: 'From idea to working system.', desc: 'Thoughtful interfaces, connected data, and practical engineering.' },
  Portfolio: { title: 'See the thinking in the work.', desc: 'Explore interfaces, analytics, and automation through the project collection.' },
  Dashboards: { title: 'A clearer view of your data.', desc: 'Discover reporting experiences, dashboard examples, and analytical tools.' },
  Workspace: { title: 'Useful tools. Less friction.', desc: 'A place for practical resources, templates, and connected workflows.' },
  Blog: { title: 'Follow your next question.', desc: 'Explore technical guides and ideas across data, engineering, and AI.' },
  Connect: { title: 'Good work starts here.', desc: 'Meet the person behind the work, explore the channels, or start a conversation.' },
};

function DestinationLink({ item, onSelect }: { item: Destination; onSelect: () => void }) {
  const pathname = usePathname();
  const external = item.href.startsWith('http');
  const current = !external && item.href === pathname;
  return <Link href={item.href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} onClick={onSelect} className={styles.destination} aria-current={current ? 'page' : undefined}>
    <span className={styles.destinationIcon} aria-hidden="true">{item.icon}</span><div className={styles.destinationText}><h3>{item.title}</h3><p>{item.desc}</p></div><ArrowUpRight className={styles.destinationArrow} aria-hidden="true"/>
  </Link>;
}

export default function Navbar() {
  const ebooksEnabled = useContext(EbookNavigation);
  const navLinks = baseNavLinks;
  const groups: Record<string, NavigationGroup> = { ...baseGroups, Products: { ...baseGroups.Products, items: baseGroups.Products.items.filter(item => ebooksEnabled || item.href !== '/ebooks') } };
  const sessionCtx = useContext(SessionContext);
  const session = sessionCtx?.data ?? null;
  const pathname = usePathname();
  const [open,setOpen] = useState<string|null>(null);
  const [mobileOpen,setMobileOpen] = useState(false);
  const [mobileSection,setMobileSection] = useState<string|null>(null);
  const [scrolled,setScrolled] = useState(false);
  const root = useRef<HTMLElement>(null);
  const announcementRef = useRef<HTMLDivElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);
  const mobileTrigger = useRef<HTMLButtonElement>(null);
  const closeMobile = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLElement|null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>|null>(null);
  const active = open ? groups[open] : null;
  const intro = open ? introductions[open] : null;
  const closeAll = () => { setOpen(null);setMobileOpen(false);setMobileSection(null);if(mobileOpen)mobileTrigger.current?.focus(); };
  const cancelClose = () => { if(closeTimer.current) clearTimeout(closeTimer.current); };
  const scheduleClose = () => { cancelClose();if(root.current?.querySelector('[id^="navigation-panel-"]')?.contains(document.activeElement))return;closeTimer.current=setTimeout(()=>setOpen(null),180); };

  useEffect(() => {
    const header = root.current;
    if (!header) return;
    const measure = () => {
      const announcementHeight = announcementRef.current?.offsetHeight ?? 0;
      const announcementOffset = Math.max(0, announcementHeight ? announcementHeight + 8 - window.scrollY : 0);
      header.style.setProperty('--announcement-offset', `${announcementOffset}px`);
      const navigationHeight = header.offsetHeight - announcementOffset;
      document.documentElement.style.setProperty('--site-frame-top', `${navigationHeight + (announcementHeight ? announcementHeight + 8 : 0) + 14}px`);
      document.documentElement.style.setProperty('--site-header-bottom', `${Math.ceil(header.getBoundingClientRect().bottom)}px`);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    if (announcementRef.current) observer.observe(announcementRef.current);
    measure();
    window.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', measure);
      document.documentElement.style.removeProperty('--site-header-bottom');
      document.documentElement.style.removeProperty('--site-frame-top');
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const panel = root.current?.querySelector<HTMLElement>(`#navigation-panel-${open}`);
    const trigger = lastTrigger.current;
    if (!panel || !trigger) return;
    const align = () => {
      // Use layout coordinates so the popup's entrance animation cannot shift the pointer.
      const header = root.current!.getBoundingClientRect();
      const link = trigger.getBoundingClientRect();
      const left = header.left + (header.width - panel.offsetWidth) / 2;
      panel.style.setProperty('--menu-origin-x', `${Math.max(24, Math.min(panel.offsetWidth - 24, link.left + link.width / 2 - left))}px`);
    };
    align();
    const observer = new ResizeObserver(align);
    observer.observe(panel);
    observer.observe(root.current!);
    window.addEventListener('resize', align);
    return () => { observer.disconnect(); window.removeEventListener('resize', align); };
  }, [open]);

  useEffect(()=>{
    const update=()=>setScrolled(window.scrollY>20);
    update();window.addEventListener('scroll',update,{passive:true});
    const breakpoint=window.matchMedia('(min-width:1100px)');
    const resize=()=>{setOpen(null);setMobileOpen(false);setMobileSection(null);};
    breakpoint.addEventListener('change',resize);
    return()=>{window.removeEventListener('scroll',update);breakpoint.removeEventListener('change',resize);if(closeTimer.current)clearTimeout(closeTimer.current);};
  },[]);

  useEffect(()=>{
    if(!open&&!mobileOpen)return;
    const pointer=(event:PointerEvent)=>{
      const target = event.target as Node;
      if(!root.current?.contains(target) && !mobilePanelRef.current?.contains(target)){
        setOpen(null);
        setMobileOpen(false);
      }
    };
    const keyboard=(event:KeyboardEvent)=>{
      if(event.key==='Escape') {event.preventDefault();setOpen(null);setMobileOpen(false);if(mobileOpen)mobileTrigger.current?.focus();else lastTrigger.current?.focus();}
      if(event.key==='Tab'&&mobileOpen){
        const focusable=Array.from(document.querySelector('#mobile-navigation')?.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),[tabindex="0"]')||[]).filter(el=>el.getClientRects().length>0);
        const first=focusable[0],last=focusable[focusable.length-1];
        if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus();}
        else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus();}
      }
    };
    document.addEventListener('pointerdown',pointer);document.addEventListener('keydown',keyboard);
    return()=>{document.removeEventListener('pointerdown',pointer);document.removeEventListener('keydown',keyboard);};
  },[open,mobileOpen]);

  useEffect(()=>{
    if(!mobileOpen)return;
    const previous=document.body.style.overflow;document.body.style.overflow='hidden';closeMobile.current?.focus();
    return()=>{document.body.style.overflow=previous;};
  },[mobileOpen]);

  const focusPanel=(label:string)=>{
    setOpen(label);
    requestAnimationFrame(()=>root.current?.querySelector<HTMLElement>(`#navigation-panel-${label} a`)?.focus());
  };
  const accountRole=(session?.user as {role?:string}|undefined)?.role;

  return <>
    <div ref={announcementRef} className={styles.announcementSlot}><TopAnnouncementBar /></div>
    <header data-site-header ref={root} className={`${styles.header} ${scrolled?styles.scrolled:''} ${open?styles.expanded:''}`} onMouseEnter={cancelClose} onMouseLeave={scheduleClose} onBlur={event=>{if(!mobileOpen&&!event.currentTarget.contains(event.relatedTarget as Node|null))setOpen(null);}}>
      <div className={styles.bar}>
        <Link href="/" className={styles.logo} aria-label="Datta Sable DATA / DESIGN / ENGINEERING — Home" onClick={closeAll}><BrandLockup /></Link>
        <nav className={styles.desktopNav} aria-label="Primary navigation">{navLinks.map(link=>link.mega?<Link key={link.label} href={link.href} className={styles.navLink} aria-expanded={open===link.label} aria-controls={`navigation-panel-${link.label}`} data-current={pathname === link.href || pathname.startsWith(link.href + '/')} aria-current={pathname===link.href?'page':undefined} onMouseEnter={event=>{cancelClose();lastTrigger.current=event.currentTarget;setOpen(link.label);}} onClick={closeAll} onKeyDown={event=>{if(event.key==='ArrowDown'){event.preventDefault();lastTrigger.current=event.currentTarget;focusPanel(link.label);}}}>{link.label}<ChevronDown size={11}/></Link>:<LibraryEntryLink key={link.label} href={link.href} className={styles.navLink} data-current={pathname === link.href || pathname.startsWith(link.href + '/')} aria-current={pathname===link.href?'page':undefined} onMouseEnter={()=>setOpen(null)} onClick={closeAll}>{link.label}</LibraryEntryLink>)}</nav>
        <div className={styles.actions}><Link className={styles.searchLink} href="/search" aria-label="Search the site" onClick={closeAll}>Search</Link>
          <Link href="/contact" className={styles.projectCta} onClick={() => { trackBusinessEvent('project_cta_click', 'header'); closeAll(); }}>Discuss a Project</Link>
          <div className={styles.theme} onFocusCapture={()=>setOpen(null)}><ThemeToggle/></div>
          {session?<div className={styles.headerAccount}><HeaderAccount name={session.user?.name} isAdmin={accountRole?.toUpperCase()==='ADMIN'} onSignOut={()=>signOut()}/></div>:<Link className={styles.signIn} aria-label="Sign in" href={`/sign-in?callbackUrl=${encodeURIComponent(pathname || "/")}`} onClick={closeAll}><User size={14}/><span>Sign in</span></Link>}
          <button ref={mobileTrigger} type="button" className={styles.menuToggle} aria-label={mobileOpen?'Close navigation':'Open navigation'} aria-expanded={mobileOpen} aria-controls="mobile-navigation" onClick={()=>{setOpen(null);setMobileOpen(value=>!value);}}>{mobileOpen?<X size={19}/>:<Menu size={19}/>}</button>
        </div>
      </div>
      {active&&intro&&open&&<div className={styles.mega} id={`navigation-panel-${open}`} onMouseEnter={cancelClose}>
        <span className={styles.menuPointer} aria-hidden="true" />
        <div className={styles.megaInner}>
          <aside className={styles.spotlight}><span className={styles.kicker}><i/> EXPLORE / {open.toUpperCase()}</span><h2>{intro.title}</h2><p>{intro.desc}</p><div className={styles.atlas}><MegaMenuArt category={open} /></div><Link href={active.featured.href} target={active.featured.href.startsWith('http')?'_blank':undefined} rel={active.featured.href.startsWith('http')?'noopener noreferrer':undefined} className={styles.featured} onClick={closeAll}><div><span>A PLACE TO BEGIN</span><strong>{active.featured.title}</strong></div><ArrowUpRight size={16}/></Link></aside>
          <div className={styles.directory}><div className={styles.directoryTop}><span>CHOOSE YOUR NEXT DIRECTION</span><Link className={styles.overview} href={navLinks.find(link=>link.label===open)?.href||'/'} onClick={closeAll}>Explore {open.toLowerCase()} <ArrowUpRight size={13}/></Link></div><div className={styles.menuGrid}>{open === 'Services' ? [
              { label: 'Development & design', titles: ['Web Development', 'Custom Business Applications', 'UI/UX Design', 'Graphic Design'] },
              { label: 'Data & intelligence', titles: ['Business Intelligence & Power BI', 'Microsoft Fabric & Data Engineering', 'Excel & MIS Automation', 'Technical Consulting'] },
              { label: 'Automation & growth', titles: ['AI & Business Automation', 'SEO & Technical Audit', 'Digital Marketing', 'Pricing & Engagements'] },
            ].map(group => <section className={styles.serviceGroup} key={group.label} aria-label={group.label}><h3 className={styles.groupLabel}>{group.label}</h3>{group.titles.flatMap(title => active.items.filter(item => item.title === title)).map(item => <DestinationLink key={item.title} item={item} onSelect={closeAll} />)}</section>) : active.items.map(item=><DestinationLink key={item.title} item={item} onSelect={closeAll}/>)}</div><div className={styles.directoryFoot}><span>{String(active.items.length).padStart(2,'0')} DESTINATIONS / {open.toUpperCase()}</span><button type="button" className={styles.closeDesktop} onClick={()=>{setOpen(null);lastTrigger.current?.focus();}}><kbd>ESC</kbd> Close panel</button></div></div>
        </div>
      </div>}
    </header>
    <span id="page-content" data-site-content-start tabIndex={-1} className="site-content-start" />

    {mobileOpen && (
      <div ref={mobilePanelRef}>
        <div className={styles.mobileBackdrop} onClick={closeAll} aria-hidden="true" />
        <div id="mobile-navigation" className={styles.mobilePanel} role="dialog" aria-modal="true" aria-labelledby="mobile-navigation-title">
          <div className={styles.mobileIntro}>
            <Link href="/" className={styles.mobileLogo} onClick={closeAll} aria-label="Datta Sable DATA / DESIGN / ENGINEERING — Home">
              <BrandLockup />
            </Link>
            <button ref={closeMobile} type="button" className={styles.closeMobile} aria-label="Close navigation panel" onClick={closeAll}>
              <X size={17}/>
            </button>
          </div>
          <nav className={styles.mobileScroll} aria-label="Mobile navigation"><Link className={styles.mobileOverview} href="/search" onClick={closeAll}>Search articles, products and research</Link>
            <div className={styles.mobileHeading}>
              <span>EXPLORE / DATTA SABLE</span>
              <h2 id="mobile-navigation-title">Good ideas.<br />Great possibilities<span>.</span></h2>
            </div>
            {navLinks.map((link, i) => (
              <div className={styles.mobileSection} key={link.label} data-expanded={mobileSection === link.label}>
                <div className={styles.mobileRow}>
                  <LibraryEntryLink
                    href={link.href}
                    className={styles.mobileLink}
                    data-current={pathname === link.href || pathname.startsWith(link.href + '/')}
                    aria-current={pathname === link.href ? 'page' : undefined}
                    onClick={closeAll}
                  >
                    <span className={styles.mobileIndex} aria-hidden="true">0{i + 1}</span>
                    <span className={styles.mobileLabel}>{link.label}<small>{({ Services: 'Expertise for your next idea', Portfolio: 'Selected projects & case studies', Dashboards: 'Reporting & analytics projects', Products: 'Tools built with purpose', Resources: 'Learn, explore & experiment', Blog: 'Ideas, guides & field notes', About: 'The person behind the work' } as Record<string, string>)[link.label]}</small></span>
                  </LibraryEntryLink>
                  {link.mega ? (
                    <button
                      type="button"
                      className={styles.mobileExpandBtn}
                      aria-expanded={mobileSection === link.label}
                      aria-controls={`mobile-section-${link.label}`}
                      aria-label={`Toggle ${link.label} submenu`}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setMobileSection(current => current === link.label ? null : link.label);
                      }}
                    >
                      <Plus size={15} className={`${styles.expandIcon} ${mobileSection === link.label ? styles.expandedIcon : ''}`} />
                    </button>
                  ) : (
                    <LibraryEntryLink
                      href={link.href}
                      className={styles.mobileDirectIcon}
                      onClick={closeAll}
                      aria-hidden="true"
                      tabIndex={-1}
                    >
                      <ArrowUpRight size={14} />
                    </LibraryEntryLink>
                  )}
                </div>

                {link.mega && mobileSection === link.label && (
                  <div className={styles.mobileSubmenu} id={`mobile-section-${link.label}`}>
                    <Link className={styles.mobileOverview} href={link.href} onClick={closeAll}>
                      EXPLORE ALL {link.label.toUpperCase()} <ArrowRight size={11} />
                    </Link>
                    {groups[link.label].items.map(item => (
                      <DestinationLink key={item.title} item={item} onSelect={closeAll} />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className={styles.mobileFooter}>
            <Link className={styles.mobileContact} href="/contact" onClick={() => { trackBusinessEvent('project_cta_click', 'mobile_navigation'); closeAll(); }}>Let’s build something<ArrowUpRight size={20} aria-hidden="true" /></Link>
            <div className={styles.mobileAccountRow}>
              <div><ThemeToggle /></div>
              {session ? <Link href={accountRole?.toUpperCase()==='ADMIN'?'/admin':'/account/purchases'} onClick={closeAll}><User size={16}/><span>{session.user?.name || 'Your account'}</span><ArrowRight size={15}/></Link> : <Link href={`/sign-in?callbackUrl=${encodeURIComponent(pathname || '/')}`} onClick={closeAll}><User size={16}/>Sign in to your account<ArrowRight size={15}/></Link>}
              <span>Independent by design.</span>
            </div>
          </div>
        </div>
      </div>
    )}
  </>;
}
