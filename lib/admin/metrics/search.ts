export interface SearchOpportunity {
  title: string;
  slug: string;
  impressions: number | null;
  clicks: number | null;
  ctr: number | null;
  position: number | null;
  actionableSuggestion: string;
}

export interface SearchMetrics {
  status: 'not_connected';
  note: string;
  google: {
    clicks: number | null;
    clicksTrend: string;
    impressions: number | null;
    impressionsTrend: string;
    ctr: number | null;
    averagePosition: number | null;
    indexedCount: number | null;
    totalPublished: number | null;
  };
  bing: {
    organicShare: string;
    copilotCitations: number | null;
    indexedCount: number | null;
    topQuery: string;
  };
  opportunities: SearchOpportunity[];
}

/** Search data must come from verified provider reports, never a fabricated fallback. */
export async function getSearchMetrics(): Promise<SearchMetrics> {
  return {
    status: 'not_connected',
    note: 'No verified Search Console or Bing report is connected to this metrics source. Open the provider dashboard or import a verified report before evaluating performance.',
    google: { clicks: null, clicksTrend: 'Unavailable', impressions: null, impressionsTrend: 'Unavailable', ctr: null, averagePosition: null, indexedCount: null, totalPublished: null },
    bing: { organicShare: 'Unavailable', copilotCitations: null, indexedCount: null, topQuery: 'Unavailable' },
    opportunities: [],
  };
}
