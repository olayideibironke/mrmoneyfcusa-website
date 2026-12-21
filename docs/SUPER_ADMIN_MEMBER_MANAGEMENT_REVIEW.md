# Super Admin member suspension security review

**Status:** Proposed, not applied to live Supabase. Requires explicit approval for database change.

## Intended controls
- Only a verified, nonsuspended `super_admin` may suspend or restore an ordinary member.
- Staff accounts and the acting Super Admin cannot be suspended using this endpoint.
- A reason of 5 to 500 characters is mandatory.
- Every successful change writes an audit record in the same database transaction.
- The operation preserves authentication accounts, profiles, and all historical posts.
- No direct `authenticated` access to the private audit table.
- Unchanged status returns `false` rather than generating duplicate audit entries.

## Release verification before enabling any UI
1. Review function ownership, schema grants, RLS interaction, and transaction rollback behavior.
2. Confirm an authenticated member cannot invoke the function successfully.
3. Confirm a moderator cannot invoke the function successfully.
4. Confirm a Super Admin cannot suspend themselves or any staff account.
5. Confirm suspension blocks member posting and viewing through existing member RLS.
6. Confirm restore reinstates access without deleting posts or changing identity.
7. Confirm missing/short reasons and nonexistent users cannot create audit rows.
8. Confirm audit data remains inaccessible through ordinary client queries.
9. Test using dedicated nonproduction accounts and a nonproduction database before production approval.

**Do not run this SQL just to enable the draft dashboard.** The member directory is read-only and independently reviewable.
