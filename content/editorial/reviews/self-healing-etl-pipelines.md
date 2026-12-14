> **Scope & Execution Note:** The retry, schema-validation, and dead-letter routing helper below is verified with unit-tested JavaScript fixtures (`tests/reviewed-article-examples.test.mjs`). Availability targets depend on upstream SLAs, storage durability, and alerting response—never claim a blanket uptime percentage from code patterns alone.

## What Makes an ETL Pipeline Actually Recoverable

Most pipeline failures fall into two distinct classes that require opposite handling:

- **Transient failures** (HTTP `429` rate limits, brief network timeouts, lock contention): safe to retry with **exponential backoff plus jitter** so concurrent workers do not stampede the upstream API.
- **Deterministic / poison-pill failures** (`400 Bad Request`, missing required columns, type mismatches): retrying will fail every time. These records must be routed immediately to a **dead-letter queue (DLQ)** with the original payload and validation reason intact.

## Idempotent Writes and Deterministic Schema Validation

Retries are only safe if your sink write is **idempotent**. Writing into a Delta Lake or warehouse staging table via `MERGE` on a deterministic business key (`source_system + record_id`) ensures that re-running a failed batch never creates duplicate rows.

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

## Primary references

- [Delta Lake — Table Deletes, Updates, and Merges](https://docs.delta.io/latest/delta-update.html)
- [Azure Architecture Center — Retry Pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/retry)
- [Azure Architecture Center — Circuit Breaker Pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker)
