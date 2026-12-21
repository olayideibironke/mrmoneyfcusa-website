-- REVIEW-ONLY MIGRATION: DO NOT APPLY BEFORE EXPLICIT RELEASE AUTHORIZATION.
-- Separate community member privileges from staff privileges without deleting profiles.
-- Existing founder account retains its identity and historical content.
BEGIN;

-- Fail before changing permissions if account identities have drifted.
DO $preflight$
BEGIN
 IF NOT EXISTS (
  SELECT 1 FROM private.community_staff s
  JOIN public.member_profiles p ON p.user_id=s.user_id
  JOIN auth.users u ON u.id=s.user_id
  WHERE s.user_id='c433418e-b715-4e66-ad02-83e217ce3c31'::uuid
    AND s.role='founder' AND lower(p.username)='mrpresident'
    AND u.email_confirmed_at IS NOT NULL
 ) THEN RAISE EXCEPTION 'MrPresident identity or founder role changed'; END IF;
 IF NOT EXISTS (
  SELECT 1 FROM public.member_profiles p
  WHERE p.user_id='4983448d-bb40-4403-853d-0e19d34b963f'::uuid
    AND lower(p.username)='giran4life' AND p.suspended_at IS NULL
 ) THEN RAISE EXCEPTION 'Giran4life identity or status changed'; END IF;
 IF EXISTS (
  SELECT 1 FROM private.community_staff
  WHERE user_id='4983448d-bb40-4403-853d-0e19d34b963f'::uuid
 ) THEN RAISE EXCEPTION 'Giran4life unexpectedly has staff privileges'; END IF;
END
$preflight$;

CREATE OR REPLACE FUNCTION private.is_active_verified_member()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO ''
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.member_profiles m
    JOIN auth.users u ON u.id=m.user_id
    WHERE m.user_id=(SELECT auth.uid())
      AND m.suspended_at IS NULL
      AND u.email_confirmed_at IS NOT NULL
      AND u.is_anonymous IS NOT TRUE
      AND NOT EXISTS (
        SELECT 1 FROM private.community_staff s WHERE s.user_id=m.user_id
      )
  );
$$;

CREATE OR REPLACE FUNCTION private.is_community_staff()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO ''
AS $$
  SELECT EXISTS (
    SELECT 1 FROM private.community_staff s
    JOIN auth.users u ON u.id=s.user_id
    WHERE s.user_id=(SELECT auth.uid())
      AND u.email_confirmed_at IS NOT NULL
      AND u.is_anonymous IS NOT TRUE
      -- An existing suspended profile still blocks staff access.
      -- Staff with no member profile may be authorized independently.
      AND NOT EXISTS (
        SELECT 1 FROM public.member_profiles p
        WHERE p.user_id=s.user_id AND p.suspended_at IS NOT NULL
      )
      -- Disable staff by removing their private.community_staff grant.
  );
$$;

-- Stop staff accounts from creating or reclaiming a member profile.
-- Historical profiles are retained for attribution and suspension tracking.
DROP POLICY IF EXISTS "Verified users create own profile" ON public.member_profiles;
CREATE POLICY "Verified users create own profile"
ON public.member_profiles FOR INSERT TO authenticated
WITH CHECK (
  user_id=(SELECT auth.uid())
  AND (SELECT private.is_verified_user())
  AND NOT (SELECT private.is_community_staff())
);

-- Extend the existing role constraint to support a distinct Super Admin role.
ALTER TABLE private.community_staff
  DROP CONSTRAINT community_staff_role_check;
ALTER TABLE private.community_staff
  ADD CONSTRAINT community_staff_role_check
  CHECK (role IN ('founder', 'moderator', 'super_admin'));

-- Preserve @MrPresident's existing auth user, profile, and posts.
-- Promote only after confirming this exact account mapping during release.
UPDATE private.community_staff
SET role='super_admin'
WHERE user_id='c433418e-b715-4e66-ad02-83e217ce3c31'::uuid
  AND role='founder'
  AND EXISTS (
    SELECT 1 FROM public.member_profiles
    WHERE user_id='c433418e-b715-4e66-ad02-83e217ce3c31'::uuid
      AND lower(username)='mrpresident'
  );

-- @Giran4life must not have a staff role.
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM private.community_staff
    WHERE user_id='4983448d-bb40-4403-853d-0e19d34b963f'::uuid
  ) THEN
    RAISE EXCEPTION 'Giran4life unexpectedly has staff privileges; aborting';
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM private.community_staff
    WHERE user_id='c433418e-b715-4e66-ad02-83e217ce3c31'::uuid AND role='super_admin'
  ) THEN
    RAISE EXCEPTION 'MrPresident super-admin promotion not verified; aborting';
  END IF;
END $$;

COMMIT;
