# Experiment: Sunrun-cluster CTR rescue (Dec 25 briefing item 1)

**Owner:** Chief (briefing, 25 Dec 2026) · **KPI:** aggregate CTR ≥ 2.5% at the Jan 8–15 read, position held within 1 spot · **End:** Jan 15, 2027

## What changed (commit 6cbdd11, live 25 Dec)

Only `metaTitle` + `metaDescription` were edited. H1s, content, links, schema untouched — nothing else changes on these pages during the test.

| Page | Baseline (Dec 18–24) | New title | Variant |
|---|---|---|---|
| /blog/sunrun-solar-contract-cancellation-2026 | 10 cl / 532 impr / pos 7.7 | "Cancel a Sunrun Contract in 2026: Notice + Next Steps" | A: problem-in-searcher-words + year + payoff |
| /blog/cancel-sunrun-solar-contract-before-installation | 2 / 96 / pos 13.8 | "Cancel Sunrun Before Installation: What Works in 2026" | A |
| /blog/sunrun-complaints-california | 0 / 290 / pos 7.0 (worst gap) | "Sunrun Complaints in California (2026): Where to File Yours" | C: complaint-desk framing + named payoff |
| /blog/can-you-cancel-a-solar-contract-after-the-3-day-window | 1 / 199 / pos 15.4 | "Missed the 3-Day Solar Cancellation Window? 2026 Options" | B: missed-deadline scenario + payoff |

Aggregate baseline: 13 clicks / 1,117 impressions = **1.16% CTR**.
Meta descriptions follow the mini-answer + free-review-CTA pattern, all ≤ 160 chars (site fitter rule).

## Read protocol

- Compare like-for-like full weeks: Dec 18–24 baseline vs Jan 8–15 read week (GSC API, per-page filters, one filter per dimensionFilterGroup).
- Per-page winner reporting: which variant moved CTR most at held position.
- Do not stack any other change on these 4 pages before the Jan 15 close (Chief's instruction).
- Position moved >1 spot = read is confounded; note it, don't claim the win.
- Reference: SearchPilot controlled title-change tests, ~17.5% click lift without ranking change.

## Result

Pending — Jan 8–15 read. No win may be claimed before the window closes (standing rule).
