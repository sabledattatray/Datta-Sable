'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Download, Mail, Printer, Share2, X } from 'lucide-react';
import styles from '@/app/links/LinksHub.module.css';

const CANONICAL_URL = 'https://dattasable.com/links';

export default function ShareModal({
  open,
  onClose,
  onTrack,
}: {
  open: boolean;
  onClose: () => void;
  onTrack: (eventType: 'QR_VIEW' | 'QR_DOWNLOAD' | 'PROFILE_SHARE' | 'VCARD_DOWNLOAD') => void;
}) {
  const [copied, setCopied] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    onTrack('QR_VIEW');
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        const dialog = closeBtnRef.current?.closest('[role="dialog"]');
        const controls = dialog?.querySelectorAll<HTMLElement>('button, a[href], input');
        if (!controls?.length) return;
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [open, onClose, onTrack]);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CANONICAL_URL);
      setCopied(true);
      onTrack('PROFILE_SHARE');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: 'Datta Sable — Professional Links & Portfolio',
          text: 'Connect with Datta Sable, Independent BI & Automation Consultant.',
          url: CANONICAL_URL,
        });
        onTrack('PROFILE_SHARE');
      } catch {
        // User cancelled native share
      }
    } else {
      await handleCopy();
    }
  };

  const encodedUrl = encodeURIComponent(CANONICAL_URL);
  const encodedText = encodeURIComponent('Datta Sable — Independent BI & Automation Consultant');

  return (
    <div
      className={styles.modalBackdrop}
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={styles.modalDialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="share-dialog-title"
      >
        <div className={styles.modalHeader}>
          <h2 id="share-dialog-title" className={styles.modalTitle}>
            Share &amp; QR Code
          </h2>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className={styles.closeBtn}
            aria-label="Close share dialog"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className={styles.qrBox}>
          <img
            src="/api/links/qr?format=svg"
            alt="QR code linking to https://dattasable.com/links"
            width={180}
            height={180}
          />
          <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>dattasable.com/links</span>
        </div>

        <div className={styles.copyRow}>
          <input
            id="share-canonical-url"
            name="shareCanonicalUrl"
            type="text"
            readOnly
            value={CANONICAL_URL}
            aria-label="Canonical profile URL"
            className={styles.copyInput}
          />
          <button type="button" onClick={handleCopy} className={styles.secondaryAction}>
            {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        <div role="status" aria-live="polite" className="sr-only">
          {copied ? 'Profile link copied to clipboard.' : ''}
        </div>

        <div className={styles.shareGrid}>
          <button type="button" onClick={handleNativeShare} className={styles.secondaryAction}>
            <Share2 size={15} aria-hidden="true" />
            <span>Share</span>
          </button>
          <a
            href="/api/links/qr?format=png&download=1"
            onClick={() => onTrack('QR_DOWNLOAD')}
            className={styles.secondaryAction}
          >
            <Download size={15} aria-hidden="true" />
            <span>QR (PNG)</span>
          </a>
          <a
            href="/api/links/qr?format=svg&download=1"
            onClick={() => onTrack('QR_DOWNLOAD')}
            className={styles.secondaryAction}
          >
            <Download size={15} aria-hidden="true" />
            <span>QR (SVG)</span>
          </a>
          <button
            type="button"
            onClick={() => {
              onTrack('QR_VIEW');
              window.print();
            }}
            className={styles.secondaryAction}
          >
            <Printer size={15} aria-hidden="true" />
            <span>Print QR</span>
          </button>
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onTrack('PROFILE_SHARE')}
            className={styles.secondaryAction}
          >
            <span>LinkedIn</span>
          </a>
          <a
            href={`https://wa.me/?text=${encodedText}%20${encodedUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onTrack('PROFILE_SHARE')}
            className={styles.secondaryAction}
          >
            <span>WhatsApp</span>
          </a>
          <a
            href={`mailto:?subject=${encodedText}&body=${encodedUrl}`}
            onClick={() => onTrack('PROFILE_SHARE')}
            className={styles.secondaryAction}
            style={{ gridColumn: 'span 2' }}
          >
            <Mail size={15} aria-hidden="true" />
            <span>Share via Email</span>
          </a>
        </div>
      </div>
    </div>
  );
}
