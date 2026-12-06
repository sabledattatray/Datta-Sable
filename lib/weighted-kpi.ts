export type KpiGroup = { label: string; completed: number; total: number };
export const sampleKpiGroups: KpiGroup[] = [{ label: 'Team A', completed: 9, total: 10 }, { label: 'Team B', completed: 10, total: 100 }];
export function calculateKpi(groups: readonly KpiGroup[]) {
  if (!groups.length) throw new Error('Add at least one group.');
  let completed = 0, total = 0, sumRates = 0;
  for (const group of groups) {
    if (![group.completed, group.total].every(Number.isSafeInteger) || group.total <= 0 || group.completed < 0 || group.completed > group.total) throw new Error('Use whole counts with a positive total and completed between zero and total.');
    completed += group.completed; total += group.total; sumRates += group.completed / group.total;
    if (!Number.isSafeInteger(total) || !Number.isSafeInteger(completed)) throw new Error('Combined counts exceed the supported range.');
  }
  return { completed, total, weightedRate: completed / total, meanGroupRate: sumRates / groups.length };
}
