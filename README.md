# intouchios — InTouchKeeper

**InTouchKeeper** ([intouchkeeper.app](https://intouchkeeper.app)) — *stay close
to the people who matter.* Helps people keep in touch with friends and family
(especially long-distance friends, expats and relatives abroad): remembers
context, surfaces meaningful moments, suggests authentic replies. Human
relationship maintenance — not AI companionship, surveillance or a CRM.

`intouchios` is the internal Sneat extension ID (a Latin-style suffix, **not**
Apple iOS). InTouchKeeper is both a standalone web product and an extension
inside sneat.app.

## Confirmed product decisions

- Storage: a **user-owned Git repository** (mandatory in MVP) holding data in
  the existing **inGitDB** format, accessed only through **dalgo**. Git is
  canonical; hosted caches must be rebuildable.
- Cloud is the single intelligence/monitoring engine; **Telegram** is the first
  premium live connector (authorized chats only, explicit opt-in).
- No automatic sending or reacting — the user approves every outbound message.
- CLI is `sneat intouch` inside the Sneat CLI (no standalone CLI); the agent
  skill is `intouchkeeper`.
- Sneat identity, billing and backend are shared; branding/onboarding are
  InTouchKeeper's own. Premium price (€7.99/mo, €69.99/yr) is a hypothesis.

## Repository model

- This repo owns the implementation app (`apps/intouchios-app`), the
  `@sneat/extension-intouchios` runtime, the Go backend module and the
  intouchkeeper.app landing (`landings/`).
- The public `@sneat/extension-intouchios-contract` lives in
  [`sneat-co/sneat-ext-contracts`](https://github.com/sneat-co/sneat-ext-contracts)
  as `libs/intouchios/` (published at 0.1.0; still the template's starter
  list types — the relationship-memory types replace them as the spec lands).

## Layout

```text
apps/
  intouchios-app/        # Ionic composition root
  intouchios-app-e2e/    # Playwright harness
libs/extensions/intouchios/
  runtime/               # @sneat/extension-intouchios
landings/                # Astro marketing site for intouchkeeper.app
backend/                 # Go domain module (dalgo only)
```

## Backend

`backend/` is a Go domain module (`github.com/sneat-co/intouchios/backend`) built
to the org's
[ports-and-adapters standard](https://github.com/sneat-co/sneat-specs/blob/main/standards/extension-backend-architecture.md):
it depends on `dal-go/dalgo` only — never `sneat-go-core`, `sneat-core-modules`,
or another extension's backend — and expresses platform/cross-extension needs
as ports, satisfied by adapters in the host composition root (`sneat-go`). See
[`backend/README.md`](backend/README.md).

CI (`.github/workflows/backend-ci.yml`) runs lint/test/build on every push and
PR touching `backend/**`, and auto-tags the next `backend/vX.Y.Z` release on
push to `main`.

This is distinct from the extension's **contract** module (`dto4<id>` types,
briefs, facade interfaces) — by default `<id>/go.mod` in
`sneat-co/sneat-ext-contracts`, or a standalone `ext-<id>` repo's `backend/`
in the explicit-decision exception case. This one is the
**implementation** — DBOs, storage, facade bodies.

## Runtime API

The runtime package is deliberately an application-integration surface. Its
root entry point exports provider functions and route arrays only. It does not
export concrete services, pages, or components for other extension libraries to
consume.

```ts
import { provideIntouchios, intouchiosSpaceRoutes } from '@sneat/extension-intouchios';

bootstrapApplication(App, {
  providers: [...provideIntouchios(), provideRouter(intouchiosSpaceRoutes)],
});
```

Extension libraries use contract tokens; only the app composition root imports a
different extension's runtime package. Reusable components deserve a separate
`@sneat/extension-<id>-ui` package only when another extension needs them.

## Development

```sh
pnpm install
pnpm exec nx run-many -t lint test build
(cd backend && go build ./... && go test ./...)
```

See the [extension standards](https://github.com/sneat-co/sneat-libs/tree/main/docs/extension-standards)
for dependency rules and release sequencing.
