export default function LogoIcon({ className = 'w-6 h-6', color = 'var(--accent)', size }: { className?: string; color?: string; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true" focusable="false">
    <path d="M6 6h40c6.63 0 12 5.37 12 11.6H21c-3.4 0-6.3 2.7-6.3 6.1 0 1.7.7 3.3 1.9 4.5l10 9.8c1.4 1.4.5 2.7-1.3 2.7H6V6Z" fill={color} />
    <path d="M58 26.2H27.4c-2 0-3 2.4-1.6 3.8l9.9 9.8c4.2 4.2 1.2 9.4-4.1 9.4H6V58h40c6.63 0 12-5.37 12-12V26.2Z" fill={color} />
  </svg>;
}
