> **Scope & Execution Note:** This guide documents reproducible SQL query-plan patterns using a small synthetic order table. Index seeks, scans, and logical reads depend on engine statistics, data distribution, and concurrency; always measure `SET STATISTICS IO, TIME ON` in your target environment rather than assuming fixed speedup ratios.

## Why SARGable Predicates Matter More Than Hardware

When a warehouse or OLTP query degrades from milliseconds to minutes, the culprit is often a **non-SARGable** (Search ARGument-able) predicate rather than insufficient CPU. Wrapping an indexed column in a function forces the optimizer to scan every row because it cannot traverse the B-tree in key order.

Consider a synthetic `Orders` table with an index on `(CustomerId, OrderDate)`:

```sql
-- Non-SARGable: prevents an index seek on OrderDate
SELECT OrderId, CustomerId, TotalAmount
FROM dbo.Orders
WHERE YEAR(OrderDate) = 2026
  AND MONTH(OrderDate) = 11;

-- SARGable: allows a range seek on OrderDate
SELECT OrderId, CustomerId, TotalAmount
FROM dbo.Orders
WHERE OrderDate >= '2026-11-01'
  AND OrderDate <  '2026-12-01';
```

Notice the half-open interval (`>=` start, `<` next month). It handles `DATETIME2` fractional seconds cleanly without `BETWEEN` boundary bugs.

## Composite Index Key Order and Covering Columns

A composite B-tree index `(A, B)` is sorted first by `A`, then by `B`. That means:

| Query Filter | Index `(CustomerId, OrderDate)` | Why |
|---|---|---|
| `WHERE CustomerId = 42 AND OrderDate >= '2026-11-01'` | Range Seek | Equality on leading key, range on second key |
| `WHERE CustomerId = 42` | Seek | Leading key predicate present |
| `WHERE OrderDate >= '2026-11-01'` | Scan (or separate index) | Leading key `CustomerId` is unconstrained |

When a query selects extra columns like `TotalAmount` and `Status`, adding them via `INCLUDE (TotalAmount, Status)` eliminates expensive key lookups back to the clustered index or heap—at the cost of wider leaf pages and slightly slower writes.

## Reproducible Diagnostic Checklist

1. **Capture baseline reads**: Run `SET STATISTICS IO, TIME ON;` (SQL Server / Fabric Warehouse equivalent) and record **logical reads** rather than relying solely on wall-clock duration, which fluctuates with buffer-pool cache warmth.
2. **Inspect the actual execution plan**: Look for **Key Lookups**, **Implicit Conversions** (e.g., `VARCHAR` parameter compared against an `NVARCHAR` column), and **Spills to `tempdb`** caused by underestimated row counts.
3. **Update stale statistics**: After bulk loads exceeding 20% of table rows, verify statistics freshness before adding new indexes.
4. **Re-test under realistic concurrency**: Validate write overhead on `INSERT`/`UPDATE` paths before promoting any new covering index.

## Primary references

- [Microsoft Learn — Query Processing Architecture Guide](https://learn.microsoft.com/en-us/sql/relational-databases/query-processing-architecture-guide)
- [Microsoft Learn — Clustered and Nonclustered Indexes](https://learn.microsoft.com/en-us/sql/relational-databases/indexes/clustered-and-nonclustered-indexes-described)
- [Microsoft Learn — SET STATISTICS IO (Transact-SQL)](https://learn.microsoft.com/en-us/sql/t-sql/statements/set-statistics-io-transact-sql)
