// A database creation timestamp is not evidence of original publication.
export function knownPublicationDate(value: unknown): string | undefined {
  if (!(value instanceof Date) && (typeof value !== 'string' || !value.trim())) return undefined;
  if (typeof value === 'string') {
    const calendar = /^(\d{4})-(\d{2})-(\d{2})(?:T|$)/.exec(value);
    if (calendar) {
      const [, year, month, day] = calendar;
      const date = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
      if (date.getUTCFullYear() !== Number(year) || date.getUTCMonth() !== Number(month) - 1 || date.getUTCDate() !== Number(day)) return undefined;
    }
  }
  const parsed = new Date(value instanceof Date ? value.getTime() : value as string);
  if (typeof value === 'string' && /^[A-Za-z]{3,9}\s+\d{1,2},?\s+\d{4}$/.test(value.trim()) && Number.isFinite(parsed.getTime())) {
    return new Date(Date.UTC(parsed.getFullYear(), parsed.getMonth(), parsed.getDate())).toISOString();
  }
  return Number.isFinite(parsed.getTime()) ? parsed.toISOString() : undefined;
}
