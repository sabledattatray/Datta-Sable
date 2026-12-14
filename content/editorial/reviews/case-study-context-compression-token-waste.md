<aside>Reviewed 13 December 2026. This replaces an unsupported numerical case-study narrative with a reproducible serialization exercise. No customer savings, production token volume, model accuracy improvement or measured inference-latency reduction is claimed.</aside>

## Distinguish smaller payloads from better answers

A prompt can contain unnecessary repetition, but reducing its length does not establish that a model will answer correctly. Start by identifying the information needed for one question. For a fictional revenue summary, the assistant may need the reporting period, currency, included rows and the definition of revenue. Removing those definitions to obtain a smaller request can change the question without making the change obvious.

Treat compression as a transformation with a contract. State which fields and distinctions must survive, which text is redundant, and how you will detect a changed answer. A percentage reduction in characters, bytes or tokens describes different quantities. Do not report one as another, and do not imply a production saving from a fixture that has never been sent to a model.

## Begin with a reversible transformation

The following JavaScript removes optional JSON formatting whitespace while preserving the parsed object. The rows are synthetic, the currency is explicit, and the period is a reporting label rather than a claim about real revenue. This exact serialization exercise is checked by the repository's Node tests.

```javascript
const input = {
  period: '2026-11',
  currency: 'INR',
  rows: [
    { customerId: 'C1', recognizedRevenue: 100 },
    { customerId: 'C2', recognizedRevenue: 50 }
  ]
};
const formatted = JSON.stringify(input, null, 2);
const compact = JSON.stringify(input);
const restored = JSON.parse(compact);
const revenue = restored.rows.reduce(
  (total, row) => total + row.recognizedRevenue, 0
);
```

The expected sum is 150 in the declared currency. Compare the restored object with the original, including the period and field names. Removing formatting whitespace is a deliberately narrow example: it does not shorten verbose field names, summarize narrative context or discard history. The fixture's equality check says nothing about how a model interprets either representation.

## Keep accounting and identity information

Suppose a later optimization replaces customerId with an unexplained single-letter column and removes currency because every current row happens to use INR. A future mixed-currency input can then be combined incorrectly. Define a versioned schema and keep units near their values. If the receiver needs a legend, include that legend in the comparison rather than counting only the shorter rows.

Deduplication also requires a key and a business meaning. Two identical-looking sales lines may represent separate legitimate transactions. Do not delete one because the text matches. Distinguish repeated prompt instructions from repeated business records, and distinguish an event identifier from a customer identifier. A customer can contribute more than one valid event in the same period.

## Evaluate lossy changes against known questions

Summarizing old chat turns, trimming retrieval passages and removing columns are lossy transformations. Prepare questions that require the information you propose to remove, including dates, exceptions, negative amounts and ambiguous names. Keep a held-out evaluation set and record the expected answer and supporting source for each question.

For each candidate, compare correctness, abstention behavior and the ability to identify the supporting record. A shorter response that confidently answers an unanswerable question is a regression. Human reviewers should inspect failures that a simple exact-match score cannot explain. Do not tune a summary on the same questions used to claim its final quality.

## Measure the actual resource you intend to reduce

If the objective is UTF-8 transfer size, measure bytes with the actual encoding. If it is model input tokens, use the target model's applicable tokenizer or reported usage and record the version. If it is cost, state the applicable pricing, input/output usage and any caching conditions. A character count is not a substitute for those measurements, especially across languages or structured formats.

Measure latency with equivalent work, comparable load and repeated runs. Separate serialization time from provider queueing, network transfer and model generation. Keep cold and warm cache conditions distinct. This article provides no production dataset or measured provider experiment, so it makes no numerical claim about API spend or tail latency.

## Roll back when the contract breaks

Retain the original context during the evaluation period and record which transformation produced each request. When a check fails, compare the original, transformed input and expected answer before changing the model prompt. Make disabling the transformation possible without deleting the original evidence.

The useful result is a smaller request whose limitations you can explain. Reversible formatting changes are a straightforward starting point; semantic compression needs task-specific evaluation. Keep the difference visible so a packaging optimization does not quietly become an unsupported claim about reasoning quality.

## Primary references

- [MDN: JSON.stringify](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify)
- [NIST: AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [Editorial evidence and benchmark standards](/editorial-policy)
