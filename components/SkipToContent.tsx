'use client';

/** Keyboard users can bypass the shared header on every route. */
export default function SkipToContent() {
  return <a className="site-skip-link" href="#main-content" onClick={event => {
    const target = document.querySelector<HTMLElement>('[data-site-content-start]') ?? document.getElementById('main-content');
    if (!target) return;
    event.preventDefault();
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'start', behavior: 'instant' });
  }}>Skip to content</a>;
}
