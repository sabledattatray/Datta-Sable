import Image from 'next/image';
import Link from 'next/link';
import { productEvidence } from '@/lib/product-evidence';
import styles from './ConsultingHome.module.css';
export default function EngineeringProducts() {
  return <section className={styles.section} aria-labelledby="featured-products"><header className={styles.heading}><span className={styles.eyebrow}>PRODUCTS / ENGINEERING</span><h2 id="featured-products">Working tools. Visible assumptions.</h2><p>Independent products with source links, dated evidence and explicit limitations.</p></header><div className={styles.workGrid}>{productEvidence.map(p => <article className={styles.project} key={p.slug}><Image src={p.image} alt={`${p.name} application screen, captured ${p.screenshotDate}`} width={1200} height={760} sizes="(max-width: 760px) 90vw, 45vw" style={{ width: '100%', height: 'auto' }} /><div className={styles.projectBody}><h3>{p.name}</h3><p>{p.description}</p><small>{p.maturity}</small><p>{p.capabilities.join(' · ')}</p><p><small>Public text reviewed {p.checkedAt} · Screenshot {p.screenshotDate}</small></p><div className={styles.projectLinks}><a href={p.live} target="_blank" rel="noopener noreferrer">Open application</a><Link href="/products/engineering">Evidence and limitations</Link></div></div></article>)}</div></section>;
}
