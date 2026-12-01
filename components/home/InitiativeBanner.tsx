'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, X } from 'lucide-react';

export default function InitiativeBanner({
  text,
  cta,
  href,
}: {
  text: string;
  cta: string;
  href: string;
}) {
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    try {
      setDismissed(window.sessionStorage.getItem('initiative_banner_dismissed') === '1');
    } catch {
      setDismissed(false);
    }
  }, []);

  if (dismissed) return null;

  return (
    <div
      role="region"
      aria-label="Founder Development Initiative announcement"
      style={{
        background: 'var(--surface)',
        borderBottom: '1px solid var(--border)',
        padding: '10px 16px',
        fontSize: '13px',
        color: 'var(--text)',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '12px',
        position: 'relative',
        zIndex: 45,
      }}
    >
      <span style={{ color: 'var(--muted)' }}>
        <strong style={{ color: 'var(--accent)', marginRight: 8 }}>2026 INITIATIVE</strong>
        {text}
      </span>
      <Link
        href={href}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 5,
          color: 'var(--accent)',
          fontWeight: 700,
          textDecoration: 'none',
        }}
      >
        {cta} <ArrowUpRight size={14} />
      </Link>
      <button
        type="button"
        aria-label="Dismiss announcement"
        onClick={() => {
          setDismissed(true);
          try {
            window.sessionStorage.setItem('initiative_banner_dismissed', '1');
          } catch {}
        }}
        style={{
          background: 'transparent',
          border: 'none',
          color: 'var(--muted)',
          cursor: 'pointer',
          padding: 4,
          display: 'inline-flex',
          alignItems: 'center',
        }}
      >
        <X size={14} />
      </button>
    </div>
  );
}
