import LogoIcon from './LogoIcon';
import styles from './BrandLockup.module.css';

export default function BrandLockup({ variant = 'header' }: { variant?: 'header' | 'footer' | 'menu' }) {
  return (
    <span
      className={styles.lockup + ' ' + styles[variant]}
      data-brand-lockup
      aria-label="Datta Sable — Data / Design / Engineering"
    >
      <LogoIcon className={styles.mark} inkColor="var(--brand-ink)" color="var(--brand-accent)" />
      <span className={styles.text}>
        <span className={styles.name}>
          <strong className={styles.firstName}>Datta</strong>{' '}
          <span className={styles.lastName}>Sable</span>
          <span className={styles.dot} aria-hidden="true" />
        </span>
        <span className={styles.tagline}>DATA / DESIGN / ENGINEERING</span>
      </span>
    </span>
  );
}
