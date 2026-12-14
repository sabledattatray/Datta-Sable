> **Scope & Execution Note:** This guide documents reproducible SQL query-plan patterns using a small synthetic `Orders` table. Index seeks, scans, and logical reads depend on engine statistics, selectivity, data distribution, and concurrency; always inspect the actual execution plan and `SET STATISTICS IO, TIME ON` (SQL Server) or Query Insights (Fabric Warehouse) rather than assuming fixed speedup ratios or guaranteed seek behavior.

## Why SARGable Predicates Matter (and Why Key Order Still Governs Seeks)

When an OLTP or analytical query slows down, two distinct issues are often conflated: **non-SARGable predicates** and **composite index leading-key mismatches**.

- **SARGability (Search ARGument-able):** Wrapping a column in a scalar function (`YEAR(OrderDate) = 2026`) prevents the SQL Server optimizer from using ordered range boundaries on that column.
- **Composite Key Order:** Even with a SARGable predicate on `OrderDate`, a composite B-tree index `(CustomerId, OrderDate)` is ordered first by `CustomerId`. Filtering on `OrderDate` alone without constraining `CustomerId` leaves the leading key open and typically results in a scan rather than a seek.

Consider a synthetic `Orders` table with a composite index on `(CustomerId, OrderDate)`:

```sql
-- Non-SARGable on OrderDate: even with CustomerId = 42, the optimizer
-- cannot seek the OrderDate range and must evaluate YEAR/MONTH per row.
SELECT OrderId, CustomerId, TotalAmount
FROM dbo.Orders
WHERE CustomerId = 42
  AND YEAR(OrderDate) = 2026
  AND MONTH(OrderDate) = 11;

-- SARGable + leading key aligned: eligible for an index seek on
-- (CustomerId, OrderDate) when selectivity and statistics support it.
SELECT OrderId, CustomerId, TotalAmount
FROM dbo.Orders
WHERE CustomerId = 42
  AND OrderDate >= '2026-11-01'
  AND OrderDate <  '2026-12-01';
```

Notice the half-open interval (`>=` start, `<` next month). It handles `DATETIME2` fractional seconds cleanly without `BETWEEN` boundary bugs.

## Composite Index Key Order, Covering Columns, and Engine Differences

In **SQL Server / Azure SQL Database**, a composite B-tree index `(A, B)` is sorted first by `A`, then by `B`:

| Query Filter | Index `(CustomerId, OrderDate)` | Optimizer Behavior (Subject to Statistics & Selectivity) |
|---|---|---|
| `WHERE CustomerId = 42 AND OrderDate >= '2026-11-01'` | Range Seek eligible | Equality on leading key, SARGable range on second key |
| `WHERE CustomerId = 42` | Seek eligible | Leading key predicate present; depends on estimated row selectivity |
| `WHERE OrderDate >= '2026-11-01'` | Typically Index Scan | Leading key `CustomerId` is unconstrained (needs a separate index starting with `OrderDate` for seek eligibility) |

In SQL Server / Azure SQL, when a query selects extra columns like `TotalAmount` and `Status`, adding them via `INCLUDE (TotalAmount, Status)` can avoid key lookups back to the clustered index or heap—at the cost of wider leaf pages and additional write overhead.

**SQL Server vs. Microsoft Fabric Data Warehouse:** User-created B-tree indexes (`CREATE INDEX ... INCLUDE`) and `SET STATISTICS IO` page-read counters apply to **SQL Server and Azure SQL**. **Microsoft Fabric Data Warehouse** stores tables as **Delta Parquet** files in OneLake and does not support traditional user-managed B-tree indexes; instead, it relies on automatic Parquet min/max row-group pruning, V-Order optimization, data clustering, and `queryinsights.exec_requests_history` for diagnostics.

## Reproducible Diagnostic Checklist

1. **Capture baseline metrics**: In SQL Server / Azure SQL, run `SET STATISTICS IO, TIME ON;` and compare **logical reads** alongside CPU/elapsed time. In Fabric Data Warehouse, inspect `queryinsights.exec_requests_history` and distributed query-plan operators.
2. **Inspect the actual execution plan**: Look for **Key Lookups** (SQL Server), **Implicit Conversions** (e.g., `VARCHAR` parameter compared against an `NVARCHAR` column), and **Spills to `tempdb`** caused by cardinality estimation skew.
3. **Verify statistics freshness**: After large batch loads or deletes, ensure statistics reflect current data distribution before modifying indexes or clustering.
4. **Test write impact**: In OLTP systems, validate `INSERT`/`UPDATE` overhead under realistic concurrency before adding covering indexes.

## Primary references

- [Microsoft Learn — Query Processing Architecture Guide](https://learn.microsoft.com/en-us/sql/relational-databases/query-processing-architecture-guide)
- [Microsoft Learn — Clustered and Nonclustered Indexes](https://learn.microsoft.com/en-us/sql/relational-databases/indexes/clustered-and-nonclustered-indexes-described)
- [Microsoft Learn — SET STATISTICS IO (Transact-SQL)](https://learn.microsoft.com/en-us/sql/t-sql/statements/set-statistics-io-transact-sql)
- [Microsoft Learn — Performance guidelines in Fabric Data Warehouse](https://learn.microsoft.com/en-us/fabric/data-warehouse/guidelines-warehouse-performance)
