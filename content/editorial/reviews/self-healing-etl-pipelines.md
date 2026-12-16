> **Scope & Execution Note:** The retry, schema-validation, and dead-letter routing helper below is verified with unit-tested JavaScript fixtures (`tests/reviewed-article-examples.test.mjs`). Availability targets depend on upstream SLAs, storage durability, and alerting response—never claim a blanket uptime percentage from code patterns alone.

## What Makes an ETL Pipeline Actually Recoverable

Most pipeline failures fall into two distinct classes that require opposite handling:

- **Transient failures** (HTTP `429` rate limits, brief network timeouts, lock contention): safe to retry with **exponential backoff plus jitter** so concurrent workers do not stampede the upstream API.
- **Deterministic / poison-pill failures** (`400 Bad Request`, missing required columns, type mismatches): retrying will fail every time. These records must be routed immediately to a **dead-letter queue (DLQ)** with the original payload and validation reason intact.

## Idempotent Writes and Deterministic Schema Validation

Retries require an **idempotent** sink design. A Delta Lake `MERGE` on a deterministic business key (`source_system + record_id`) can support this design, but the statement alone does not guarantee deduplication: deduplicate the incoming batch, define version ordering, and account for concurrent writers and transaction boundaries.

```js
export function classifyAndRouteBatch(records, requiredFields = ['id', 'updatedAt', 'amount']) {
  const accepted = [];
  const deadLetter = [];

  for (const record of records) {
    const missing = requiredFields.filter(
      (field) => record?.[field] === undefined || record?.[field] === null || record?.[field] === ''
    );
    const amountValid = typeof record?.amount === 'number' && Number.isFinite(record.amount);

    if (missing.length > 0 || !amountValid) {
      deadLetter.push({
        record,
        reason: missing.length > 0 ? `Missing fields: ${missing.join(', ')}` : 'Invalid numeric amount',
      });
    } else {
      accepted.push(record);
    }
  }

  return { accepted, deadLetter };
}
```

## Backoff, Circuit Breakers, and Replay Rules

| Failure Signal | Action | Safeguard |
|---|---|---|
| HTTP `429` / `503` | Retry with capped exponential backoff + jitter | Respect `Retry-After` header; cap attempts (e.g., 5) |
| 5 consecutive upstream `5xx` | Trip circuit breaker (`OPEN` state) | Pause scheduled triggers; alert on-call channel |
| Schema drift (new/missing column) | Quarantine affected batch to DLQ | Preserve raw JSON/Parquet with schema version tag |
| Duplicate delivery of same key | Upsert (`MERGE`) on deterministic key | Compare `updatedAt` watermark before overwriting |

Always test DLQ replay on a staging partition before re-ingesting quarantined batches into production tables.

## Decide What “Recovered” Means Before Retrying

Consider an illustrative invoice import with records A, B and C. The sink commits A and B, then the worker loses its connection before receiving confirmation. Retrying the entire batch is reasonable only if writing A and B again produces the same business state. A new random identifier on every attempt defeats that property even when the transport message is identical. Retain the source identifier, source system and business version independently of the worker's attempt identifier.

Define how out-of-order versions behave. If version 12 arrives before version 11, a late retry must not overwrite the newer value. If two different payloads share the same key and version, quarantine the conflict rather than silently selecting whichever worker finishes last. The classifier above checks required values and finite numeric amounts; it does not validate timestamp syntax, currency, duplicate keys or business-version ordering. Add those checks for the real contract before using its output as a trusted load boundary.

## Keep Checkpoints and Side Effects Consistent

Advance a source checkpoint only after the corresponding sink outcome is durable. Where the source checkpoint and destination write cannot share a transaction, document the replay window and reconcile committed business keys after a crash. A checkpoint saved too early can lose records; one saved late can replay them. Idempotency and reconciliation address different parts of that problem.

Include downstream side effects in this analysis. An upsert may leave the table unchanged while a notification or payment request is issued twice. Give each external operation its own deduplication or reconciliation strategy. A timeout does not prove that the remote service rejected the operation; query its status when the provider supports that workflow.

## A Replay Drill With Observable Acceptance Criteria

Run the following exercise against isolated staging data, never by injecting failures into a customer's production load:

1. Record the input count, unique business keys, accepted records and quarantined records for a fixed fixture.
2. Stop the worker after a confirmed sink commit but before checkpoint persistence, then replay the fixture.
3. Verify final row counts and business totals, not merely a successful job status.
4. Replay an older version and confirm the newer destination value survives.
5. Correct one quarantined record, retain its original error history, and verify that only the authorized correction is loaded.

Alert on oldest unresolved quarantine age, retry exhaustion and reconciliation differences. Restrict access to raw failed payloads and apply retention rules because they may contain personal or commercial data. These are proposed operational checks; the executed JavaScript fixture does not establish distributed recovery, a throughput result or a service availability percentage.

## Primary references

- [Delta Lake — Table Deletes, Updates, and Merges](https://docs.delta.io/latest/delta-update.html)
- [Azure Architecture Center — Retry Pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/retry)
- [Azure Architecture Center — Circuit Breaker Pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker)
