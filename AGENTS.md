# AI agent guidance

This is **intouchios**, the implementation/app repo for **InTouchKeeper**
(intouchkeeper.app). Read `README.md` for the confirmed product decisions —
do not silently override them (Git-owned inGitDB storage via dalgo only, no
auto-sending, Telegram-first cloud monitoring, `sneat intouch` CLI).

- `intouchios` (this repo): product / implementation / app / landing.
- `sneat-ext-contracts` (`libs/intouchios/`): home of
  `@sneat/extension-intouchios-contract`. Never copy contract source here.

Build against the shared platform standards.

## Building UI (forms, pages, screens, modals, wizards)

Before and while writing UI components, work through the **screen-flow checklist**:
https://github.com/sneat-co/sneat-specs/blob/main/standards/frontend-ux/flows.md
(building-block docs — cards/buttons/lists/forms/modals/states/page-layout — live
alongside it). If the `ui-flow` skill is available, invoke it.

Key rules:
- A screen isn't done until its **entry** (what links here) and **exit** (where it
  sends the user) are wired to real screens. Map the flow before building.
- After a successful **create**, redirect to the new entity's **details** page
  (using the returned id, with `replaceUrl`) — unless explicitly told otherwise.
- Don't leave orphan pages, silent failures, or disconnected wizard steps.

## Extension standards

Backend wiring, frontend apps, and UX:
https://github.com/sneat-co/sneat-libs/blob/main/docs/extension-standards/README.md

## Naming: InTouchKeeper is the brand, `intouchios` is internal

Founder ruling (2026-11-05): users must never see `intouchios`. Every
user-visible string (page titles, `<title>`, `appTitle`, headers, meta tags,
aria labels, emails, bot messages) says **InTouchKeeper**. `intouchios` stays
only in code identifiers, package names, the repo/worker name and other
internal IDs.
