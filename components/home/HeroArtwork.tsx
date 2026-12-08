import styles from './HeroArtwork.module.css';

function DataCube({ variant = 'chart' }: { variant?: 'chart' | 'table' | 'network' }) {
  return (
    <g>
      <polygon points="48,0 96,28 48,56 0,28" fill="var(--art-cube-top)" stroke="var(--art-outline)" strokeWidth="1.5" />
      <polygon points="0,28 48,56 48,112 0,84" fill="var(--art-cube-left)" stroke="var(--art-outline)" strokeWidth="1.5" />
      <polygon points="48,56 96,28 96,84 48,112" fill="var(--art-cube-right)" stroke="var(--art-outline)" strokeWidth="1.5" />
      {variant === 'chart' && <>
        <path d="M57 84 67 75 76 79 88 63" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="57" cy="84" r="2.5" fill="var(--accent)" /><circle cx="67" cy="75" r="2.5" fill="var(--accent)" /><circle cx="76" cy="79" r="2.5" fill="var(--accent)" /><circle cx="88" cy="63" r="2.5" fill="var(--accent)" />
      </>}
      {variant === 'table' && <>
        <path d="m11 47 27 16M11 58l27 16M11 69l27 16" stroke="var(--art-muted)" strokeWidth="2" strokeLinecap="round" />
        <path d="m14 48 6 4M14 59l6 4M14 70l6 4" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
      </>}
      {variant === 'network' && <>
        <path d="m16 35 16 9 11-10M32 44l-1 18m0 0 12 8" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
        <circle cx="16" cy="35" r="4" fill="var(--art-cube-top)" stroke="var(--accent)" strokeWidth="2" /><circle cx="32" cy="44" r="4" fill="var(--art-cube-top)" stroke="var(--accent)" strokeWidth="2" /><circle cx="43" cy="34" r="4" fill="var(--art-cube-top)" stroke="var(--accent)" strokeWidth="2" /><circle cx="31" cy="62" r="4" fill="var(--art-cube-top)" stroke="var(--accent)" strokeWidth="2" />
      </>}
    </g>
  );
}

export default function HeroArtwork() {
  return (
    <div className={styles.stage} aria-hidden="true">
      <svg className={styles.art} viewBox="0 0 720 480" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="hero-glow" cx="0" cy="0" r="1" gradientTransform="matrix(240 0 0 190 436 230)" gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--accent)" stopOpacity=".15" /><stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
          </radialGradient>
          <filter id="hero-shadow" x="-35%" y="-35%" width="170%" height="190%">
            <feDropShadow dx="0" dy="14" stdDeviation="13" floodColor="#000000" floodOpacity=".2" />
          </filter>
        </defs>

        <rect x="14" y="16" width="692" height="448" rx="16" fill="var(--art-frame)" />
        <rect x="47" y="42" width="626" height="396" fill="var(--art-board)" />
        <text x="68" y="70" fill="var(--art-muted)" fontFamily="var(--font-syne), sans-serif" fontSize="10" letterSpacing=".6">CONNECTED SYSTEMS</text>
        <text x="651" y="70" textAnchor="end" fill="var(--art-muted)" fontFamily="var(--font-syne), sans-serif" fontSize="10" letterSpacing=".6">DATA / INTELLIGENCE</text>

        <rect x="86" y="97" width="548" height="294" rx="22" stroke="var(--art-ink)" strokeWidth="1.4" />
        <path d="M87 132h546" stroke="var(--art-outline)" />
        <path d="M111 116h21m-21 6h14" stroke="var(--art-ink)" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="150" cy="119" r="6" fill="var(--art-ink)" />
        <path d="m147 121 3-5 3 5" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M167 119h62" stroke="var(--art-ink)" strokeWidth="2" strokeLinecap="round" />
        <circle cx="606" cy="115" r="3" fill="var(--accent)" />

        <circle cx="430" cy="242" r="138" fill="url(#hero-glow)" />
        <ellipse cx="421" cy="242" rx="148" ry="104" stroke="var(--art-muted)" strokeOpacity=".34" />
        <ellipse cx="421" cy="242" rx="104" ry="149" transform="rotate(42 421 242)" stroke="var(--art-muted)" strokeOpacity=".3" />
        <ellipse cx="421" cy="242" rx="104" ry="149" transform="rotate(-42 421 242)" stroke="var(--art-muted)" strokeOpacity=".3" />
        <path d="M125 355h472" stroke="var(--art-outline)" />

        <g transform="translate(306 180) scale(.9)" filter="url(#hero-shadow)"><g className={styles.floatB}><DataCube variant="table" /></g></g>
        <g transform="translate(382 104) scale(.82)" filter="url(#hero-shadow)"><g className={styles.floatA}><DataCube variant="network" /></g></g>
        <g transform="translate(420 170) scale(1.18)" filter="url(#hero-shadow)"><g className={styles.floatC}><DataCube variant="chart" /></g></g>
        <g transform="translate(375 260) scale(.9)" filter="url(#hero-shadow)"><g className={styles.floatB}><DataCube variant="network" /></g></g>
        <g transform="translate(505 246) scale(.68)" filter="url(#hero-shadow)"><g className={styles.floatA}><DataCube variant="chart" /></g></g>

        <circle cx="232" cy="190" r="3" fill="var(--accent)" /><circle cx="552" cy="156" r="3" fill="var(--accent)" /><circle cx="285" cy="330" r="2.5" fill="var(--accent)" />
      </svg>
    </div>
  );
}
