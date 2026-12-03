# Saturday launch decision · December 5, 2026 PHT

**Full e-commerce is a no-go for the audited deployment.** A populated cart leads to a 404 at checkout, a one-unit SKU can be added twice, and all 48 products have an unverified order method. The six P0 issues remain open. There is no evidence-backed commitment date for complete commerce until checkout and order fulfillment pass an end-to-end test. [Audit and acceptance tests](WEBSITE_AUDIT.md#verified-requirements)

## Verified in Phase 0

- [x] Authenticated to Barong Heneral (copy) and loaded the URL returned by Framer in Chromium.
- [x] Inventoried every published CMS product and category. Checked phone, tablet and desktop layouts.
- [x] Verified local cart add, increment, decrement and remove. Checked flat-rate and pickup arithmetic.
- [x] Recorded the current deployment baseline and a prior ready deployment in the audit.

## December 3–4 · Parallel owner assignments

- [ ] **Owner and ChatGPT Work** — Supply SKU, asset and merchant approvals. Decide whether Saturday’s scope is transactional, inquiry-only, or deferred. Confirm who receives inquiries, shipping/pickup rules, business disclosures and go-live authority.
- [ ] **Codex after authorization to implement** — Restore contact, consultation and shop actions (#3), fix category navigation (#5) and implement approved policies and promises (#4). Align currency, brand and metadata (#6).
- [ ] **For transactional scope** — Connect checkout (#1), then enforce SKU eligibility, size selection and inventory (#2). Reconcile every in-scope price and asset with ChatGPT Work. Test the approved gateway in its test environment.
- [ ] **For inquiry-only scope** — Show only owner-approved products and accurate images. Route primary actions to the verified inquiry channel, suppress cart, checkout and purchase claims, and confirm test delivery with the recipient. Reassess the relevant P0 issues against this narrower scope.
- [ ] **Before accepting Framer edits** — Establish a restorable Framer copy or version with the owner. Confirm custom-domain/HTTPS configuration if that domain is in scope. Git history covers the audit documents only.

## December 5 · Owner decision

| Route | Evidence required to approve | Decision if missing |
|---|---|---|
| Full e-commerce | All six P0s closed and retested. Approved SKU and size can reach hosted checkout with the correct PHP amount and shipping. A test success creates one order and updates inventory and notifications. Decline, cancel, refund and fulfillment paths have evidence. | Defer transactional launch. |
| Catalog and inquiry | Owner approves scope, policies, source data and photos. Mobile and desktop navigation and the inquiry path work. A test inquiry with phone reaches the named business recipient. Purchase paths are suppressed. | Defer the inquiry launch. |

P1 work covers catalog filters (#7), gallery presentation (#8) and accessibility (#9). Any unverified hero image must be withheld from launch scope. Review-data field migration (#10) is P2. Publication requires the owner’s explicit approval and a production smoke test after release.
