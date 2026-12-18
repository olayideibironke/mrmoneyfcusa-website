# MR. MONEY FC USA | Membership and Editorial Acceptance Criteria

## Access model

- The Dispatch (music, awards, tours, news, authorized YouTube embeds) is readable without registration.
- All forum rooms, posts, replies, reactions and member profiles require an authenticated, email-verified, active member.
- Public visitors and unauthenticated requests must never retrieve forum data, including through direct URLs, API calls or database queries.
- Free self-service registration: email, password, unique username, country, optional avatar.
- Email verification is mandatory before forum access. Users can sign out, reset passwords and request account deletion.
- Server-side authorization and database RLS enforce access. Client-side hiding alone is never accepted.
- Members cannot grant themselves moderator/admin status. Admin authorization must be held in trusted server-side data.
- Suspended accounts cannot read or write private forum data.
- Members can report posts. Admins can remove posts, suspend users, and review an audit trail.
- Rate limiting, spam controls, content moderation, abuse handling, retention and privacy policies must be operational before launch.
- Never use real member data in development tests.

## Editorial model

- Editors can publish categorized stories: New Music, Awards, Tours, News.
- Every factual story includes source attribution, publication date and an editor-reviewed summary.
- Tour entries must distinguish announced dates from rumors and provide official ticket links where appropriate.
- YouTube playback occurs in an on-page privacy-conscious embed activated by the visitor.
- Videos must be from authorized uploaders; embedded playback is subject to the uploader's embedding permissions.
- No rehosting or downloading copyrighted music/videos.
- Editors can correct or unpublish articles. A review step prevents unverified updates from being published.

## Release gates

1. GitHub lint, typecheck and production build green.
2. Supabase project identified or created on a confirmed free plan.
3. Auth email confirmation and password recovery tested.
4. RLS tests prove anonymous and suspended users cannot access forum data.
5. Moderation and abuse protections tested.
6. YouTube embed, accessibility and mobile layout reviewed.
7. Privacy, terms, community rules and editorial disclosures approved.
8. No deployment or DNS changes without approval.
