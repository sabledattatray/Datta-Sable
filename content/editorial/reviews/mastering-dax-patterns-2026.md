<aside>Reviewed 13 December 2026. This is a synthetic worked example, with AI-assisted drafting and editorial review. The arithmetic is checked by repository tests. The DAX is illustrative: it has not been executed in Power BI Desktop during this review.</aside>

## Start with the business question

A useful margin measure should explain how much revenue remains after the recorded cost for the current selection. It should not average percentages from transactions that contribute different amounts of revenue. Before choosing an advanced DAX pattern, write down the grain, numerator, denominator and expected behavior when the denominator is zero. Those choices determine whether the result answers the business question.

Use this small Sales table to separate correctness from performance. Each row represents one sales line. The values are fictional, in one currency, and exclude tax, returns and currency conversion. Import the table into your own test model and assign numeric data types before creating the measures.

| Line | Region | Revenue | Cost |
|---|---|---:|---:|
| A | North | 100 | 60 |
| B | North | 50 | 45 |
| C | South | 150 | 90 |

Total revenue is 300; cost is 195; profit is 105. The total margin is therefore 105 / 300 = 35%. The individual margins are 40%, 10% and 40%. Their unweighted mean is 30%, which gives each line equal influence rather than weighting by revenue. Neither operation is inherently invalid, but only the weighted result answers this article's question.

## Define base measures before ratios

Create separate measures so that the same business definitions are reused in cards, matrices and checks. The following are four separate measure definitions, not one expression to paste into a single measure editor.

```dax
Revenue = SUM(Sales[Revenue])

Cost = SUM(Sales[Cost])

Gross Profit = [Revenue] - [Cost]

Gross Margin = DIVIDE([Gross Profit], [Revenue])
```

Microsoft documents DIVIDE as returning the alternate result, or BLANK by default, for division by zero. Leaving the alternate result unspecified preserves the distinction between an undefined ratio and a genuine zero margin. Do not replace blanks with zero simply to make every card display a number. Choose the display behavior with the report's users and keep it consistent across visuals.

## Check the current filter context

Put Region on matrix rows, with Revenue, Cost, Gross Profit and Gross Margin as values. North should show revenue 150, cost 105, profit 45 and margin 30%. South should show 150, 90, 60 and 40%. The grand total should remain 35%. A grand total evaluates the measure in its total filter context; it is not an instruction to average the two displayed percentages.

If a Region slicer does not change the result, inspect which table contains Region, its relationship to Sales, the relationship direction and any filter-removal expressions in the measures. Do not add bidirectional relationships before understanding the intended filter path. In a larger model, repeat the check with the actual dimension table rather than assuming this single-table exercise validates every relationship.

## Use variables to name a result

A variable makes an intermediate result easier to read. It does not behave like a mutable spreadsheet cell that recalculates whenever later code changes context. The following example uses the already computed margin to classify a fictional target. The 30% threshold is an example business choice, not a recommended benchmark for every organization.

```dax
Margin Status =
VAR CurrentMargin = [Gross Margin]
RETURN
    IF(
        ISBLANK(CurrentMargin),
        BLANK(),
        IF(CurrentMargin >= 0.30, "At target", "Below target")
    )
```

When an expression needs a modified filter context, study CALCULATE and verify the intended result with explicit selections. Storing a value in a variable and then expecting that stored value to be recomputed under another filter can produce a plausible but incorrect answer. Keep each context change small enough to inspect.

## Verify edge cases before tuning

Add a fourth line with zero revenue and zero cost, and test it in isolation. The margin should be blank under the definition above. Then test the original three rows, each region and an empty selection. If your real data includes negative revenue, decide how returns should affect the denominator; the exercise does not supply that policy.

Only investigate speed after the answers agree. Record model size, relationships, storage mode, visual query, filters and cold/warm conditions when comparing timings. Variables and reusable measures can improve clarity, but they do not establish a guaranteed latency reduction. This walkthrough verifies small arithmetic expectations, not DAX engine performance or a production semantic model.

## Primary references

- [Microsoft: DIVIDE](https://learn.microsoft.com/en-us/dax/divide-function-dax)
- [Microsoft: CALCULATE and modified filter context](https://learn.microsoft.com/en-us/dax/calculate-function-dax)
- [Microsoft: use variables in DAX](https://learn.microsoft.com/en-us/dax/best-practices/dax-variables)
- [Weighted KPI worked research](/research/weighted-kpi-aggregation)
