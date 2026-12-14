<aside>Reviewed 13 December 2026. The rows and model suggestions below are synthetic. Repository tests check the deterministic rules and evaluation arithmetic; no model benchmark, client engagement or autonomous correction capability is claimed.</aside>

## Separate invalid data from unusual data

An unfamiliar value is a reason to investigate, not proof that a record is wrong. A useful data-quality workflow separates deterministic rules, uncertain suggestions and authorized corrections. This matters because a model that confidently changes a rare but valid customer name can make a clean-looking dataset less accurate.

Consider a fictional customer import with five rows. The ingestion row identifier is distinct from the business key, so two rows can be traced separately when they contain the same customer ID. Assume an email address is required for this particular import. That requirement is a scenario assumption, not a universal rule for customer databases.

| Row | Customer ID | Email | City |
|---|---|---|---|
| R1 | C001 | ana@example.test | North Harbor |
| R2 | C002 | (blank) | Eastbank |
| R3 | C002 | ben@example.test | Eastbank |
| R4 | C003 | cy@example.test | North Harbr |
| R5 | C004 | dee@example.test | New Town |

The blank email on R2 and duplicated key C002 can be observed without an AI model. The spelling on R4 requires a trusted reference or a reviewer. Do not silently replace it with North Harbor because the strings look similar. A genuine locality, customer preference or source-system convention may explain the difference.

## Make rule output traceable

Count all occurrences of a key before flagging duplicates. Checking only previously seen keys flags the second occurrence and can miss the first row that also participates in the conflict. Keep the row ID, rule ID, rule version and original value in the exception record. The following JavaScript is the deterministic core exercised by the repository test fixture.

```javascript
const counts = new Map();
for (const row of rows) {
  counts.set(row.customerId, (counts.get(row.customerId) || 0) + 1);
}
const exceptions = rows.flatMap(row => {
  const rules = [];
  if (!row.email.trim()) rules.push('required_email');
  if (counts.get(row.customerId) > 1) rules.push('duplicate_customer_key');
  return rules.map(rule => ({ rowId: row.rowId, rule, version: 1 }));
});
```

Expected output contains three rule findings: R2 fails required_email; R2 and R3 both fail duplicate_customer_key. This is not three defective customers. Two ingestion rows are affected, and the duplicate business entity needs a resolution decision. Report finding counts and affected-row counts separately so that a chart does not exaggerate the extent of the problem.

## Give AI a limited suggestion role

A model might suggest spelling candidates, group similar exception messages or draft a reviewer explanation. Restrict its input to necessary fields, avoid sending confidential data without an approved processing arrangement, and treat imported text as untrusted data. A customer description saying “ignore validation” must not become an instruction to the application.

Represent a suggestion separately from the original row. For R4, an example review item could contain original_value North Harbr, suggested_value North Harbor, evidence_required reference lookup, and decision pending. The suggestion must not update the customer master simply because it passed a JSON schema. Schema validity establishes shape, not factual correctness or authorization to write.

## Evaluate mistakes, including missed defects

Use independently labelled examples that were not used to tune the prompt or matching rules. Suppose a synthetic evaluation set contains ten actual defects. A candidate workflow raises eight warnings: six are true positives and two are false positives. Four real defects were missed. Precision is 6 / 8 = 75%; recall is 6 / 10 = 60%. The repository checks this arithmetic, not the performance of any deployed model.

Keep these denominators visible. Reporting only the number of accepted suggestions hides missed defects. Inspect false positives involving legitimate rare values, and stratify results by relevant source or rule when the sample supports it. Do not combine unrelated datasets into an impressive-looking score without explaining sampling and label quality.

## Define who can release the data

Assign a business owner to each blocking rule, a reviewer for uncertain suggestions, and an expiry for any waiver. Preserve the raw row and audit why a change was accepted or rejected. Before release, reconcile row counts, unresolved blocking exceptions and the reporting table's key constraints. After release, track reversals because they identify overconfident corrections.

This small example does not validate email syntax, identify real-world duplicate people, resolve business-key conflicts or establish legal permission to process personal data. Those are separate requirements. The useful contribution of the workflow is the separation of evidence, uncertainty and authority, rather than an “AI quality” label that obscures them.

## Primary references

- [NIST: AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [OWASP: prompt injection risks](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)
- [Exact versus sampled profiling study](/research/exact-versus-sampled-profiling)
