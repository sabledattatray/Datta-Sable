<aside>Reviewed 13 December 2026. This is a synthetic validation walkthrough, replacing an unsupported percentage-based client case study. Repository tests execute the JavaScript validator below. No model consistency rate, customer engagement or production reliability benchmark is claimed.</aside>

## Define the application's contract first

A prompt can ask for JSON, but the application still needs to decide what a valid result means. Syntactically valid JSON may contain a string where an amount is expected, an unsupported status or an unexpected instruction-bearing field. Define the fields, types, permitted values and failure behavior before selecting a prompt template.

Use a fictional reporting assistant that returns the status of a small revenue summary. Its response contains exactly three fields: period, revenue and status. The period is a reporting month in YYYY-MM form; revenue is a finite number in the currency already established by the trusted request; status is either ready or needs_review. This contract is illustrative and intentionally too small to represent a complete accounting system.

## Validate outside the model

The following JavaScript checks the shape and basic values. It rejects arrays, null, extra properties, malformed periods, non-numeric revenue and unsupported status values. It does not decide whether the revenue is factually correct, whether the user may see it or whether the period is closed. Those decisions require trusted application data and authorization.

```javascript
function validSummary(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const keys = Object.keys(value).sort();
  if (keys.join(',') !== 'period,revenue,status') return false;
  return typeof value.period === 'string' &&
    /^\d{4}-(0[1-9]|1[0-2])$/.test(value.period) &&
    typeof value.revenue === 'number' && Number.isFinite(value.revenue) &&
    ['ready', 'needs_review'].includes(value.status);
}
```

Parse the model response with a real JSON parser before calling this function. Catch parse errors and treat them as an explicit failure, not as a reason to execute the response as JavaScript. Do not use eval to make a nearly valid response work. For a larger interface, use an established schema validator and test its configuration, error messages and supported schema features.

## Check meaning after shape

A response with period 2026-11, revenue 150 and status ready passes the shape check. It still needs to match the authorized query and reporting definition. If the trusted source contains synthetic lines of 100 and 50, the application can independently reconcile the result to 150. If the response reports another period or includes a provisional transaction, schema validity has not solved the business error.

Keep that reconciliation separate from the model's explanation. A persuasive paragraph is not evidence that the underlying calculation ran. When the source cannot answer the question, the application should support an explicit review or abstention path rather than coercing the assistant into returning a plausible number.

## Bound retries and preserve failures

If the response fails validation, record a bounded error category and decide whether a retry is justified. A malformed JSON response, an unauthorized request and a source-system outage are different problems. Retrying an unauthorized request with a stronger prompt is not a permission fix. Repeating a mutating action can also duplicate side effects, so this example limits the model's role to proposing a read result.

Set a retry budget and route exhausted cases to a reviewer or a clear error state. Preserve the original invalid response in an appropriately protected diagnostic record when retention rules allow it. Do not silently repair a financial amount or change a reporting period to make the validator pass.

## Build an evaluation that includes failure cases

The repository test set accepts the valid synthetic object and rejects a numeric string, an impossible month, an extra command field, an array and null. It also checks that the example revenue sum is 150. These tests establish the validator's behavior on those fixtures. They do not measure a language model's rate of generating valid or correct responses.

To evaluate an actual model, define a held-out task set with expected answers, count parse failures separately from schema failures and factual mismatches, and record model/configuration versions. Include ambiguous requests and cases where abstention is the correct outcome. Report the denominator and sampling method with any percentage, and retain enough evidence to reproduce the result.

## Keep authority outside the response

An object that passes validation should not carry its own authorization to update records, publish content or send messages. Bind those operations to the authenticated user and a separate approved workflow. Treat prompt text, retrieved documents and model output as inputs to review rather than sources of permission.

A reliable system combines a clear request, constrained output, deterministic checks, trusted calculations and understandable failure handling. A prompt format can help organize the request, but no template alone establishes a universal consistency percentage or eliminates production errors.

## Primary references

- [MDN: JSON.parse](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse)
- [OWASP: prompt injection risks](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)
- [NIST: AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
