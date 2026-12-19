# Launch readiness | 19 December 2026

**Hold public promotion.** Local production checks passed. The existing Vercel site remains unchanged with noindex and robots disallow enabled.

## Completed

- Direct free signup from desktop, mobile and hero navigation. Added desktop awards access, Escape handling, visible focus and keyboard country selection.
- Aligned early-access and required country wording. Added signup guidance, guarded stale username checks, handled immediate sessions and improved recovery feedback.
- Guarded against stale room responses, hidden removed messages in member views, preserved refresh errors, verified moderation updates return a row and redirected signed-out sessions.
- Added a branded social image and metadata, retained the SVG icon, editorial sources and existing architecture. Locked dependencies. No changes to automation, database or hosting.

## Evidence

- Node 22. npm install passed with zero reported vulnerabilities. npm run lint, npx tsc --noEmit and npm run build passed. No test script. Windows initially skipped the optional native Tailwind scanner. Retrying the locked scanner restored utility CSS. Check styling even when builds pass.
- Local production Chrome at 360 and 1440 px returned 200 for all 12 routes and 404 for an unknown URL. No document overflow. Checked menu open/Escape, keyboard country selection, required fields, recovery form navigation, guest and staff denial, archive/awards/history search and click-to-load YouTube iframe. Internal route crawl including update categories, manifest, icon and preview PNG passed.
- Existing production routes returned 200. Live Supabase email signup enabled, auto-confirm off. Invalid login rejected. Username RPC responded. All four private tables returned 401 to anonymous HEAD requests. Reviewed live RLS and verified membership and staff checks in SQL. Only a publishable key is used by the client.
- No test inbox, member or staff credentials supplied. No live accounts or posts created. Successful signup, email delivery, recovery, authenticated access and role enforcement remain unproven. External editorial destinations, video playback, screen readers and physical devices were not exhaustively tested.

## Release steps

1. Connect the Vercel team owning mrmoneyfcusa-website. The available team returned 404. Verify Git integration, Node 22, free plan and Supabase site URL plus allowed /community and /reset-password redirects. Confirm outbound email delivery to non-team inboxes and capacity within free limits.
2. With controlled accounts, test signup, confirmation in the same browser, profile activation, duplicate usernames, login, logout and recovery. Verify anonymous, unverified and suspended denial, member posting/reporting, staff removal and member denial of staff actions. Suspended profiles can appear missing under RLS. Review profile insert grants for joined_at and suspended_at before launch.
3. Confirm spam controls, moderation coverage, suspension and audit procedures, deletion and appeals contact, retention, terms and policy approval. Complete the gates in docs/membership-and-editorial-acceptance.md.
4. Run npm ci, npm run lint, npx tsc --noEmit and npm run build. Push a reviewed branch for GitHub checks and Vercel preview. Verify preview styling, redirects and flows before production promotion. Keep indexing blocked until production onboarding passes. Then allow public pages in src/app/robots.ts and src/app/layout.tsx while retaining noindex on account and private routes. Rebuild, deploy and check headers, HTML, robots and social image. Roll back to the prior verified deployment on failure.

## Instagram checklist

- [ ] Verify the production link and email handoff in Instagram's browser and external mobile browsers.
- [ ] Check preview, independent fan disclaimer, source links and current show dates.
- [ ] Confirm moderation coverage and support contact before adding the verified URL to the bio.
- [ ] Monitor verification failures and reports after announcement. Leave Buffer automation unchanged.
