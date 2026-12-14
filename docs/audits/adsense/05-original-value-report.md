# Tools and original value

Confirmed defect: the local Open MIS implementation only switches `SAMPLE_DATASETS`. Its previous copy nevertheless claimed XLSX uploads, worker parsing, offline PWA operation, sanitizing exports and measured sub-18ms latency. Those claims were not substantiated by that implementation. Links to an external application did not establish local functionality.

Implemented correction: preserve all four selectable scenarios and their KPI/distribution displays, identify the values as synthetic presets, describe formulas as illustrative rather than executed, remove unsupported capability/performance/comparison claims, and explain report grain, denominators, reconciliation and limitations. External application and repository links remain available, with explicit separate-implementation boundaries. Metadata and SoftwareApplication schema now match this behavior.

Browser verification exercised HR scenario selection at 360 and 1440 pixels. The control updates its selected state and displayed heading; no horizontal overflow or axe findings remained after the shared link styling fix. Screenshots: local ignored `output/adsense-openmis-360.png` and `output/adsense-openmis-1440.png`.

Other evidence: repository research fixtures and `lib/product-evidence.ts` already distinguish observed interfaces, historical screenshots and unverified external claims. Fabric Master, DataVerity and the Excel subdomain source remain outside this implementation scope. External privacy, export correctness and licenses are not independently certified by this audit.

Further work: manually test the BI ROI and Mermaid tools, inspect every project claim and verify linked repositories/assets. Do not infer completed project testing from the Open MIS result.
