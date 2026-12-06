import Link from 'next/link';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './EngineeringPage.module.css';
export function engineeringMetadata(title: string, description: string, path: string): Metadata {
  return { title: { absolute: title + ' | Datta Sable' }, description, alternates: { canonical: 'https://dattasable.com' + path }, openGraph: { title, description, url: 'https://dattasable.com' + path, type: 'website', images: ['/images/datta-sable-og.webp'] }, twitter: { card: 'summary_large_image', title, description, images: ['/images/datta-sable-og.webp'] } };
}
export default function EngineeringPage({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children: React.ReactNode }) {
  return <><Navbar /><main className={styles.page}><nav aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true"> / </span><span>{eyebrow}</span></nav><header className={styles.header}><p className={styles.eyebrow}>{eyebrow}</p><h1>{title}</h1><p>{description}</p></header><div className={styles.body}>{children}</div></main><Footer /></>;
}
