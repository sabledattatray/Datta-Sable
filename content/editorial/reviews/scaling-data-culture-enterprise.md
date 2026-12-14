<aside>Reviewed 13 December 2026. This four-week pilot is a proposed organizational exercise using fictional figures. It is not a completed consulting engagement, a Microsoft certification requirement or a promise of adoption improvement.</aside>

## Begin with one disputed metric

A data-culture program needs a concrete decision to improve. Suppose two departments report different monthly revenue: 12.4 million and 11.8 million in the same currency. The 0.6 million gap is a reconciliation task, not immediate evidence that one team is careless. One report may include provisional invoices while the other excludes them, or their date cutoffs may differ.

Select this single metric for a small pilot. Name a business owner who can decide the definition, a reporting engineer who can trace the transformations and two departmental users who can explain their operational exceptions. Reserve time for them to compare actual report outputs. A large training attendance list does not establish that the definition became more reliable.

## Week one: write an explicit contract

Describe the metric's grain, included transaction states, date field, timezone, currency treatment, exclusions and refresh expectations. Record which business decision the number supports. List unresolved questions instead of hiding them in a dashboard tooltip. The business owner should approve the meaning; a data engineer should not silently settle an accounting question by choosing the easiest available column.

Use a reconciliation bridge for the fictional gap. If 0.4 million is provisional invoicing and 0.2 million is a cutoff difference, the bridge explains 12.4 minus 0.4 minus 0.2 equals 11.8. That arithmetic reconciles the example but does not prove either policy is correct. Keep the record-level evidence private and show only the authorized aggregates needed for review.

## Week two: build a small known-answer fixture

Create a synthetic set that covers the agreed rules: included transactions, excluded statuses, a boundary-date item, a return and an item requiring a currency decision. Have the participants calculate the expected result independently before running the report. Differences in the handwritten result reveal ambiguity in the definition earlier than a polished dashboard can.

Then trace the report back through its semantic measure and transformations to the source fields. Check that row grain and relationship paths match the intended aggregation. Record the fixture version and expected outputs alongside the metric contract. A successful exercise with ten rows does not establish production completeness, so reconcile representative authorized source totals separately.

## Week three: define publishing and endorsement

Decide which workspace and review process are appropriate for exploratory and shared reporting. Give users a route to propose a useful experiment without presenting it as an authoritative enterprise number. For a shared report, require a named owner, an accessible metric definition, known refresh behavior, a change log and a correction contact.

Microsoft Fabric's endorsement system includes Promoted, Certified and Master data badges, with eligibility and permissions described in its documentation. Certification reflects an organization-authorized reviewer applying that organization's standards. It is not a universal guarantee of perfect data, and it does not inherently require a particular storage mode or the absence of DirectQuery. Define local criteria explicitly rather than inventing a Microsoft requirement.

Check current tenant settings and item eligibility before promising a badge. The pilot can produce an endorsement request with supporting evidence even when the participants are not authorized to certify the item themselves. Record who can approve that request and how users distinguish a draft from the accepted reporting asset.

## Week four: test a real decision and a correction

Ask each department to answer the same authorized business question using the proposed report. Compare the answer and its explanation with the agreed definition. Introduce a labelled test correction, such as a late transaction changing the reporting period, and observe how the owner updates the report and communicates the impact. Do not alter genuine financial records to create the exercise.

Measure what the pilot can actually support: unresolved definition questions, reconciliation differences, owners assigned, known-answer checks passed and time required to process the simulated correction. Training participation can be recorded separately. Avoid claiming a percentage productivity gain without a baseline, comparable work and a stated measurement method.

## Decide whether to expand

End the pilot with a written decision: expand, repeat a specific check or stop until a dependency is resolved. If the reports still disagree, identify the unresolved rule and owner rather than rolling the ambiguity into a larger program. Preserve legitimate departmental analysis while clarifying which definition is used for the shared decision.

The schedule is illustrative; four weeks is not evidence that every organization can finish on that timetable. The durable output is a versioned metric contract, a reproducible fixture, a reviewed publishing path and a correction process that users can find. Those artifacts give a data-champions community practical work to maintain after the initial meetings end.

## Primary references

- [Microsoft Fabric: endorsement overview and permissions](https://learn.microsoft.com/en-us/fabric/governance/endorsement-overview)
- [Microsoft: Power BI adoption roadmap](https://learn.microsoft.com/en-us/power-bi/guidance/powerbi-adoption-roadmap-overview)
- [Weighted KPI aggregation research](/research/weighted-kpi-aggregation)
