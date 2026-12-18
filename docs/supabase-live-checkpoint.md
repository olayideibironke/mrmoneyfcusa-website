# Live database checkpoint: 2026-12-18

Supabase project: `mrmoneyfcusa`
Project reference: `ulehjniavvmnknxcsvwn`
Organization: Primary / The Roger Group
Region: `us-east-1`
Cost quoted at creation: $0 monthly

## Applied migrations

1. `initial_verified_member_forum`: member_profiles, forum_rooms, forum_posts, forum_reports, four seeded rooms, indexes, row-level security, grants, and membership check.
2. `secure_verified_profile_creation`: fixes profile insert authorization using a private, security-definer verified-user check.

## Verified

- Project status: ACTIVE_HEALTHY.
- All four public forum tables: rowsecurity = true.
- Supabase security advisor: no findings.
- No existing Supabase project was modified.
- No real members or posts were created.

## Important

- Registration and chat UI not yet live.
- No deployment or DNS changes.
- Existing `docs/forum-schema-draft.sql` is an earlier draft, **not** an exact record of the applied migrations.
- Supabase dashboard migration history is authoritative for the deployed schema.
- Authorization and moderation still require end-to-end testing before launch.
- No service-role key belongs in GitHub or the browser.
