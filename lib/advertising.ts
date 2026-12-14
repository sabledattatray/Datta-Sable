// Review-mode default: keep account verification, but do not serve advertising
// until the owner has verified account/CMP settings and explicitly enables it.
export const advertisingEnabled =
  process.env.NODE_ENV === 'production' && process.env.NEXT_PUBLIC_ADSENSE_ENABLED === 'true';
