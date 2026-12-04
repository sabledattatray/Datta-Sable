import type { ReactNode } from 'react';

const artwork: Record<string, ReactNode> = {
  Services: <>
    <path d="M58 30h29m46 0h29M58 73h29m46 0h29" opacity=".25" strokeDasharray="3 4" />
    <rect x="82" y="22" width="56" height="60" rx="12" fill="var(--bg)" />
    <path d="m101 42-10 10 10 10m18-20 10 10-10 10m-6-25-6 30" strokeWidth="1.5" />
    <rect x="34" y="18" width="24" height="24" rx="6" opacity=".45" /><path d="M41 30h10m-5-5v10" />
    <rect x="162" y="61" width="24" height="24" rx="6" opacity=".45" /><path d="m169 73 4 4 7-8" />
    <circle cx="46" cy="73" r="5" opacity=".3" /><circle cx="174" cy="30" r="5" fill="currentColor" stroke="none" />
  </>,
  Work: <>
    <rect x="30" y="17" width="111" height="70" rx="9" opacity=".3" /><path d="M30 33h111" opacity=".2" />
    <circle cx="40" cy="25" r="1" /><circle cx="46" cy="25" r="1" /><circle cx="52" cy="25" r="1" />
    <rect x="42" y="43" width="32" height="31" rx="4" opacity=".25" /><path d="M84 48h40M84 57h30M84 66h22" opacity=".45" />
    <rect x="116" y="46" width="73" height="47" rx="7" fill="var(--bg)" />
    <path d="m126 79 13-12 13 5 24-16m-7 0h7v7" strokeWidth="1.5" /><circle cx="178" cy="22" r="5" fill="currentColor" stroke="none" />
  </>,
  Products: <>
    <path d="m110 10 43 23-43 23-43-23 43-23Z" fill="var(--bg)" strokeWidth="1.3" />
    <path d="M67 33v38l43 23 43-23V33M110 56v38m-21-72 43 23v13" opacity=".6" />
    <path d="M29 52h23m116 0h23M39 43v18m143-18v18" opacity=".25" />
    <circle cx="41" cy="24" r="4" opacity=".4" /><circle cx="180" cy="82" r="4" fill="currentColor" stroke="none" />
  </>,
  Resources: <>
    <path d="M110 29c-20-14-43-14-65-9v60c23-5 45-3 65 10 20-13 42-15 65-10V20c-22-5-45-5-65 9Z" fill="var(--bg)" />
    <path d="M110 29v61M59 35c13-1 25 1 36 7M59 48c13-1 25 1 36 7M59 61c13-1 25 1 36 7m30-26c11-6 23-8 36-7m-36 20c11-6 23-8 36-7m-36 20c11-6 23-8 36-7" opacity=".35" />
    <path d="M188 24v14m-7-7h14" /><circle cx="29" cy="68" r="4" opacity=".35" />
  </>,
  Blog: <>
    <rect x="52" y="17" width="105" height="73" rx="8" opacity=".35" /><path d="M66 32h57M66 41h35M66 61h31m-31 9h41m-41 9h31" opacity=".5" />
    <rect x="116" y="29" width="28" height="23" rx="4" opacity=".3" />
    <path d="m130 84 7-20 40-40 12 12-40 40-19 8Zm7-20 12 12m20-44 12 12" fill="var(--bg)" strokeWidth="1.3" />
    <path d="m130 84 7-3-4-4Z" fill="currentColor" /><circle cx="34" cy="31" r="4" fill="currentColor" stroke="none" />
  </>,
  About: <>
    <circle cx="110" cy="51" r="41" opacity=".16" strokeDasharray="3 5" /><circle cx="110" cy="37" r="12" fill="var(--bg)" />
    <path d="M85 75c0-15 11-23 25-23s25 8 25 23" strokeWidth="1.3" />
    <path d="M43 29h22m-11-6v12m101 39h22" opacity=".35" /><circle cx="49" cy="74" r="5" opacity=".45" />
    <path d="m164 22 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" fill="var(--bg)" opacity=".75" />
  </>,
};

export default function MegaMenuArt({ category }: { category: string }) {
  return <svg viewBox="0 0 220 103" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" data-menu-art={category}>{artwork[category] || artwork.Services}</svg>;
}
