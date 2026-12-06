'use client';

import { useEffect } from 'react';

type ModelContext = {
  registerTool: (tool: Record<string, unknown>, options?: { signal: AbortSignal }) => void | Promise<void>;
  unregisterTool?: (name: string) => void;
};

/** Register once per mount, and release ownership on remount or navigation. */
export default function WebMcpProvider() {
  useEffect(() => {
    const controller = new AbortController();
    let context: ModelContext | undefined;
    let registered = false;
    try {
      context = (document as Document & { modelContext?: ModelContext }).modelContext
        ?? (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
      if (typeof context?.registerTool !== 'function') return;
      const result = context.registerTool({
        name: 'search_knowledge_base',
        description: 'Search technical guides, Microsoft Fabric tutorials, Power BI blueprints, and data engineering case studies on Datta Sable’s website.',
        inputSchema: {
          type: 'object',
          properties: { query: { type: 'string', description: 'Search keywords, e.g. Fabric OneLake, DAX or SQL window functions', minLength: 1, maxLength: 200 } },
          required: ['query'],
        },
        annotations: { readOnlyHint: true },
        execute: async ({ query }: { query: unknown }) => {
          if (typeof query !== 'string' || !query.trim() || query.length > 200) {
            return { success: false, message: 'Enter a search query between 1 and 200 characters.' };
          }
          const search = query.trim();
          const target = `/blog?q=${encodeURIComponent(search)}`;
          window.location.assign(target);
          return { success: true, url: `https://dattasable.com${target}`, message: `Navigating to articles matching "${search}"` };
        },
      }, { signal: controller.signal });
      registered = true;
      // Some implementations reject asynchronously when registration is unavailable.
      void Promise.resolve(result).catch(() => { registered = false; });
    } catch {
      // Optional browser capability; page rendering and human search remain available.
    }
    return () => {
      controller.abort();
      // Compatibility with older implementations that do not yet honor AbortSignal.
      if (registered) {
        try { context?.unregisterTool?.('search_knowledge_base'); } catch { /* Already released. */ }
      }
    };
  }, []);
  return null;
}
