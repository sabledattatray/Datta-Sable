import LogoIcon from './LogoIcon';
import artwork from '@/data/brand-artwork.json';
import styles from './BrandLockup.module.css';

/** Outlined lettering keeps the header, drawer and footer sharp without font swaps. */
export default function BrandLockup({ variant = 'header' }: { variant?: 'header' | 'footer' | 'menu' }) {
  return <span className={styles.lockup + ' ' + styles[variant]} data-brand-lockup>
    <svg className={styles.artwork} width={artwork.width} height={artwork.height} viewBox={'0 ' + artwork.viewBoxY + ' ' + artwork.width + ' ' + artwork.height} role="img" aria-label="Datta Sable — Data / Design / Engineering" focusable="false">
      <g transform={'translate(0 ' + artwork.markY + ')'}><LogoIcon size={artwork.markSize} className="" inkColor="var(--brand-ink)" color="var(--brand-accent)" /></g>
      <path d={artwork.wordmarkPath} fill="var(--brand-ink)" />
      <path d={artwork.taglinePath} fill="var(--brand-caption)" />
      <rect x={artwork.dotX} y={artwork.dotY} width={artwork.dotSize} height={artwork.dotSize} fill="var(--brand-accent)" />
    </svg>
  </span>;
}
