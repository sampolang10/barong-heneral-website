# Phase 0 handoff · December 3, 2026 PHT

**Codex completed the read-only inspection of Barong Heneral (copy).** Framer authentication, the published site and browser QA worked in Cloud. Both launch routes remain blocked pending the acceptance tests in the checklist. ChatGPT Work owns Notion synchronization, Google Sheets and Drive review, and project coordination. [Audit and issues](WEBSITE_AUDIT.md#verified-requirements) · [Launch gates](LAUNCH_CHECKLIST.md)

| Existing BH work | Assigned role | Evidence or decision needed |
|---|---|---|
| BH-00–03 and project coordination | ChatGPT Work | Update the existing MVP with issues #1–10, P0/P1/P2, owners, dependencies and acceptance criteria from the audit. Mark access and inspection complete. Keep implementation and launch approval open. Link the GitHub branch or PR and confirm exact task mappings. |
| BH-04–14 · catalog and assets | ChatGPT Work, with owner sign-off | Return a per-SKU manifest with approved item identity, PHP price or “From” rule, size/variant stock, order method, supplied description, approved primary/secondary image references and any reason to withhold. Reconcile all 48 CMS rows, seven live categories and 13 coming-soon categories. Prioritize BH-BT-01 and BH-BT-03 for the ordering and stock regressions. |
| BH-17, BH-23–27 · business facts | ChatGPT Work coordinates, owner approves | Provide business name, public address and contact, inquiry recipient, approved payment methods, dispatch times, fees, destinations, pickup, returns, privacy contact and warranty. Resolve the conflicting worldwide free-shipping, ₱15 flat-rate, USD and Fe Vesture claims. |
| BH-13–25, BH-28–32 · implementation and QA | Codex after approval for an implementation phase | Start with checkout, eligibility/stock, consultation/contact, category links and currency. Retest each issue against the published acceptance criteria in a safe test environment. ChatGPT Work independently checks selected content and inquiry delivery. |
| BH-33–36 · release | Owner with Codex | Approve scope, rollback reference and target domain. Review evidence and issue a go/no-go decision on December 5 PHT. |

**Continuation.** Use branch `audit/codex`. The November 19 baseline is Framer deployment `f74d239b7`. The audit produced documentation, evidence screenshots and issues. No Framer edits, test payment, order or publication occurred. The authenticated API and public browser checks require no local transfer. [Verified site](https://heavenly-benefits-974767.framer.app/)
