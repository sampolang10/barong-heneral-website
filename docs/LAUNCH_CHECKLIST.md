# Saturday launch gate — December 5, 2026 (PHT)

All unchecked = not independently verified. See Notion for BH task-level status; this is an acceptance checklist, not a duplicate tracker.

## Both launch routes
- [ ] Exact Framer copy verified and safe rollback recorded (BH-00–03).
- [ ] Approved, SKU-matched hero images; accurate price/identity; uncertain products withheld (BH-04–14).
- [ ] Responsive homepage, navigation, categories, details, accessible primary actions (BH-15–18).
- [ ] Business disclosures, verified contact/inquiry form with phone, relevant privacy and policies (BH-26–27).
- [ ] Critical security, accessibility, performance and broken-link defects resolved (BH-28–32).
- [ ] Domain/HTTPS and required plan verified; owner approves final scope and publish (BH-33–34).
- [ ] Production smoke test and rollback readiness (BH-35).

## Route A: transactional store (preferred, conditional)
- [ ] Owner approves commerce architecture, costs, shipping and merchant setup (BH-19, BH-23).
- [ ] Verified sizes, inventory and totals; cart add/update/remove (BH-20–21).
- [ ] Secure checkout, supported activated payment/COD, test success/failure/cancel/refund (BH-22–24).
- [ ] Valid order record, notification, stock and fulfillment verified (BH-25, BH-32).

## Route B: catalog and inquiry only (owner must approve)
- [ ] All nonfunctional cart and checkout entry points hidden, clear inquiry CTAs.
- [ ] Confirm inquiries reach business inbox and accurate contact info; no unverified prices.
- [ ] Do not describe site as fully transactional. Defer checkout until Route A passes.

No-go: unresolved P0 defects for approved route; no owner approval; wrong images or prices; broken primary flow; critical privacy/security issues. No live charge or publish without authorization.

## December 3 PHT decision and sequence

**No-go for December 5 on current evidence.** All gates above remain open. See [the access findings](WEBSITE_AUDIT.md).

1. **P0, December 3–4.** Restore access to the Framer project, verified preview, Notion MVP and approved catalog sources. Confirm the project identity and rollback reference. Reconcile BH task ownership in the existing MVP.
2. **P0, before the December 5 decision.** Audit the preview and validate catalog records, responsive navigation, primary actions, inquiries, policies and common launch gates. For transactional scope, additionally verify inventory, shipping, cart, checkout, payment outcomes and fulfillment in an approved test environment.
3. **December 5 PHT.** Proceed only with the route whose P0 gates pass and whose scope the owner explicitly approves. If transaction gates are open, assess inquiry-only scope against its own gates. If any required gate for that scope is open, defer launch.
4. **P1/P2.** Schedule verified, nonblocking issues after triage. Assign BH IDs and priorities from the existing MVP once reconciled.
