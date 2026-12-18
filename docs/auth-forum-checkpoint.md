# Authentication and private forum implementation checkpoint

Date: 2026-12-18

## Implemented in source
- Pinned `@supabase/supabase-js` and `@supabase/ssr` dependencies.
- Supabase browser client using the dedicated project publishable key.
- `/join`: free signup, email confirmation prompt, login and password recovery request.
- `/reset-password`: password change with an authenticated recovery session.
- `/community`: checks Supabase Auth, verified email, membership profile and database permissions.
- Four private rooms, post creation, post reporting, sign-out and manual refresh.
- All forum data requests use the user's session and database row-level security.

## Release blockers
- Verify GitHub Actions for this commit and commit a dependency lockfile.
- Configure Supabase Auth redirect allowlist and site URL after domain deployment plan.
- Confirm email verification, password recovery and profile activation end to end.
- Test anonymous, unverified, suspended and authenticated-user access directly against database.
- Implement operational moderation, rate limiting and abuse protection.
- Implement member data deletion and update privacy notice before public registration.
- Complete accessibility, responsive and editorial tests.
- Do not deploy or point production DNS yet.

The code is under development. Do not advertise registration or private chat as publicly available.
