-- REVIEW ONLY. Apply only as part of an explicitly approved database release.
-- Read-only directory with server-side Super Admin authorization.
-- Staff accounts retain historical profiles but must not appear as community members.
CREATE OR REPLACE FUNCTION public.super_admin_member_directory()
RETURNS TABLE (user_id uuid, username text, country text, joined_at timestamptz, suspended_at timestamptz)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
 SELECT m.user_id,m.username,m.country,m.joined_at,m.suspended_at
 FROM public.member_profiles m
 WHERE NOT EXISTS (SELECT 1 FROM private.community_staff assigned WHERE assigned.user_id=m.user_id)
 AND EXISTS (
   SELECT 1 FROM private.community_staff s
   JOIN auth.users u ON u.id=s.user_id
   WHERE s.user_id=(SELECT auth.uid())
     AND s.role='super_admin'
     AND u.email_confirmed_at IS NOT NULL
     AND u.is_anonymous IS NOT TRUE
     AND NOT EXISTS (
       SELECT 1 FROM public.member_profiles p
       WHERE p.user_id=s.user_id AND p.suspended_at IS NOT NULL
     )
 )
 ORDER BY m.joined_at DESC
 LIMIT 500;
$$;
REVOKE ALL ON FUNCTION public.super_admin_member_directory() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.super_admin_member_directory() TO authenticated;
