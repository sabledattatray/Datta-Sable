'use client';

import Link from 'next/link';
import type { ComponentProps } from 'react';
import { trackBusinessEvent, type BusinessEvent } from '@/lib/conversion-events';

export default function BusinessLink({ event, location, category, ...props }: ComponentProps<typeof Link> & { event: BusinessEvent; location: string; category?: string }) {
  // Native anchors keep same-page navigation independent of the app router.
  if (typeof props.href === 'string' && props.href.startsWith('#')) {
    const { href, ...anchorProps } = props;
    return <a {...anchorProps} href={href} onClick={() => trackBusinessEvent(event, location, category)} />;
  }
  return <Link {...props} onClick={() => trackBusinessEvent(event, location, category)} />;
}
