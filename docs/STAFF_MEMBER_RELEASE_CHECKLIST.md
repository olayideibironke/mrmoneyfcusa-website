# Staff and member access separation: release checklist

**Status:** Draft only. No live database migration or production deployment authorized.

## Verified baseline
- Staff: `@MrPresident` is an email-verified founder with an active existing profile.
- Member: `@Giran4life` has no staff grant.
- Current role constraint permits `founder` and `moderator`; the staged migration adds `super_admin`.
- The last reviewed website workflow passed. Check the most recent commit workflow again before release.

## Release prerequisites
1. Obtain explicit owner approval for both live database permission changes and production website release. They are distinct approvals.
2. Confirm latest GitHub quality gate, preview deployment, and database schema are unchanged from the reviewed baseline.
3. Back up or capture the existing function definitions, RLS policy definitions, role constraint, and current staff-role records for rollback.
4. Review the entire `supabase/role-separation-review.sql` transaction and preflight checks. Do not execute it during review.
5. Confirm that no other application workflows depend on staff also qualifying as a member.
6. Apply the approved transaction in a coordinated release window. It must complete atomically, and the site must be promoted without leaving an extended inconsistent period.
7. Verify role predicates and RLS with actual authenticated sessions. SQL run as a privileged administrator does **not** prove RLS works for members.
8. Test member sign-in, staff sign-in, unauthorized cross-portal access, community posting, moderation read/remove, logout, and existing historical content.
9. If a check fails, halt release and follow the reviewed rollback plan. Do not delete accounts or forum history.

## Human acceptance checks (after approval and coordinated activation)
- Sign in as `@Giran4life` through Member Sign In: community available, staff moderation denied.
- Sign in as `@MrPresident` through Staff Sign In: moderation available, member community denied.
- Check the homepage displays the correct entry point for each signed-in role.
- Verify both sign-out actions, direct URL access, and mobile navigation.
- Verify old posts remain visible to members and existing reports remain accessible to authorized staff.

**Important:** Preview deployments may use the production Supabase project. Do not treat a preview URL as a database sandbox. Do not run the staged SQL against production just to enable preview testing.
