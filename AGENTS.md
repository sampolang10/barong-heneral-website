# Shared agent instructions

## Scope and safety
- Target only the Barong Heneral copy linked in README.md. Preserve its native Framer layout, components and CMS. No rebuild unless explicitly approved.
- Start with read-only audit using authorized Framer MCP or Server API, plus browser testing of verified preview. Do not claim capabilities or findings without evidence.
- Before edits, establish a Framer backup/branch/copy and record rollback. Git rollback alone does not revert Framer.
- Never invent prices, SKU, fabric, size, stock, production times or design details. Unpriced products are inquiry-only; uncertain SKU or inaccurate images are withheld.
- No paid subscriptions, production DNS changes, live charges or publishing without explicit owner approval. Never collect raw card data in a Framer form.
- Use credentials via local environment or approved secret storage; never commit or print them. Rotate any previously uploaded key. Avoid customer PII in evidence.

## Shared working process
1. Read README.md, Notion MVP and open issues; use existing BH task IDs, not a second competing task list.
2. Record task claim/owner in issue or Notion before editing shared resources; avoid simultaneous edits of same Framer page/CMS item or file.
3. Work in separate branches (e.g. audit/codex, assets/work, fix/BH-14). Open PRs with BH IDs and test evidence; review before merging. Do not force-push or overwrite others' changes.
4. GitHub is authoritative for technical documents, custom code/scripts and evidence; Notion is authoritative for task status, priorities, owner decisions and launch gates. Framer is authoritative for native site design; approved commerce backend is authoritative for live stock/prices if integrated. Google Sheets and Drive are verified input assets.
5. Link each issue/PR/commit and Framer preview/version to corresponding Notion task. No automatic cross-platform sync is assumed. Each agent must update both where authorized; if blocked, record pending sync and exact evidence in the handoff.
6. Mark done only after acceptance criteria pass. Record Not tested / Blocked rather than guessing. Report next action and unresolved risks at handoff.

## Owners
- Codex: exact project audit, technical implementation, integration, tests and rollback.
- ChatGPT Work: source data, image approvals/QC, asset manifest, policies drafts, independent browser QA, Notion updates; GitHub docs/issues when authorized.
- Owner: production scope, approved assets/prices, business/payment decisions, subscriptions and go-live.
