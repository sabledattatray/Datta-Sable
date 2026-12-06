import artwork from '@/data/brand-artwork.json';

/** Split D with a transparent S cutout; favicons use exactly the same paths. */
export default function LogoIcon({ className = 'w-6 h-6', color = 'var(--accent)', inkColor = color, size }: { className?: string; color?: string; inkColor?: string; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 112 112" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true" focusable="false">
    <svg x="0" y="0" width="50" height="112" viewBox="0 0 50 112" overflow="hidden"><path d={artwork.markPath} fill={inkColor} fillRule="evenodd" /></svg>
    <svg x="56" y="0" width="56" height="112" viewBox="56 0 56 112" overflow="hidden"><path d={artwork.markPath} fill={color} fillRule="evenodd" /></svg>
  </svg>;
}
