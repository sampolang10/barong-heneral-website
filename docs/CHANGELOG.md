# Change log

No website changes have been verified. Add dated entries with BH task, agent, changed files/pages/CMS items, before/after evidence, testing result, Framer rollback reference and Git commit/PR. Do not treat a Git commit as proof a Framer change was deployed.

## December 3, 2026 PHT · Phase 0 · BH-00–03

- Moved the audit, launch checklist, handoff and changelog to the paths documented in README.
- Recorded verified Cloud access failures, storefront checks still pending and evidence required for the launch decision.
- Verified the GitHub main ref and read the issue list. Loaded the official Framer SDK locally. Framer editor, Notion and Sheets access returned tunnel failures. The Framer credential was absent.
- No changes to Framer pages, CMS, settings or deployment. Framer rollback reference remains pending project access.

## December 3, 2026 PHT · Phase 0 inspection resumed · BH-02

- Verified the ready project credential with an authenticated Framer Server API connection. Read project identity, publishing records, deployment history, routes, components, custom code and both CMS collections. This supersedes the earlier Framer access failure.
- Opened the published URL in Chromium. Checked all 48 product and 20 category URLs, the fixed routes, cart and wishlist interactions, contact and consultation entry points, and the checkout destination. Captured three viewport examples and ran axe-core on four representative pages.
- Updated the audit, Saturday launch checklist and ChatGPT Work handoff. Created ten GitHub issues with BH references, reproduction evidence, dependencies and acceptance tests. [Issue index](WEBSITE_AUDIT.md#verified-requirements)
- Recorded a no-go decision for complete e-commerce on the audited deployment. The website was inspected read-only. Framer baseline remains `f74d239b7`. Notion synchronization and source approvals are assigned to ChatGPT Work.

## December 4, 2026 PHT · BH-17 · Draft inquiry flow

- Created three unpublished Framer page copies for the inquiry workflow. Updated the draft homepage actions and product-detail action, and added the owner-approved inquiry email and form.
- Saved the component source under `framer/CatalogInquiry.tsx`. Verified Framer’s stored source, type check, native rendering and five-breakpoint layer state. Chromium checked the email draft at 375, 768 and 1280 px.
- Production still reports the November 19 deployment. No test email was sent. [Drafts, evidence and rollback](HANDOFF.md#december-4-pht--bh-17-inquiry-draft)
