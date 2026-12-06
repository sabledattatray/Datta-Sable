# Performance audit

No production Core Web Vitals or fresh Lighthouse score is available for this increment. Existing 6 December quality report is historical evidence, not a new measurement.

New editorial content is server rendered, shares existing fonts and avoids new packages/animations. The new calculation lab is a small client module with no upload or network request. Search is server rendered with 24 results per page; published article bodies are inspected on the server, not serialized into a client index. Engineering product screenshots use next/image responsive sizing.

Measure homepage, article, product, research and service routes on a final production build. Targets remain LCP <=2.5s, INP <=200ms, CLS <=0.1 at field p75. Lab and field results must be recorded separately. Do not infer an achieved 95 score from the implementation choices.
