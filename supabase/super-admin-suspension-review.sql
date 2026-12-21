-- REVIEW ONLY: requires separate owner approval before applying to production.
-- Super Admin-only member suspension with an append-only audit record.
-- This function does not delete accounts, posts, or history.
CREATE TABLE IF NOT EXISTS private.member_moderation_audit (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  actor_id uuid NOT NULL,
  target_id uuid NOT NULL,
  action text NOT NULL CHECK (action IN ('suspend','restore')),
  reason text NOT NULL CHECK (char_length(trim(reason)) BETWEEN 5 AND 500),
  created_at timestamptz NOT NULL DEFAULT now()
);
REVOKE ALL ON private.member_moderation_audit FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.super_admin_set_member_suspension(
  target_user_id uuid,
  should_suspend boolean,
  action_reason text
)
RETURNS boolean
LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = ''
AS $$
DECLARE
  actor uuid := auth.uid();
  normalized_reason text := trim(coalesce(action_reason,''));
BEGIN
  IF actor IS NULL OR target_user_id IS NULL OR should_suspend IS NULL
     OR char_length(normalized_reason) NOT BETWEEN 5 AND 500 THEN
    RAISE EXCEPTION 'Invalid suspension request';
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM private.community_staff s
    JOIN auth.users u ON u.id=s.user_id
    WHERE s.user_id=actor AND s.role='super_admin'
      AND u.email_confirmed_at IS NOT NULL AND u.is_anonymous IS NOT TRUE
      AND NOT EXISTS (
        SELECT 1 FROM public.member_profiles own
        WHERE own.user_id=actor AND own.suspended_at IS NOT NULL
      )
  ) THEN
    RAISE EXCEPTION 'Not authorized';
  END IF;
  IF target_user_id=actor OR EXISTS (
    SELECT 1 FROM private.community_staff s WHERE s.user_id=target_user_id
  ) THEN
    RAISE EXCEPTION 'Staff accounts cannot be changed by member suspension';
  END IF;
  UPDATE public.member_profiles
    SET suspended_at=CASE WHEN should_suspend THEN now() ELSE NULL END
    WHERE user_id=target_user_id
      AND ((should_suspend AND suspended_at IS NULL)
           OR (NOT should_suspend AND suspended_at IS NOT NULL));
  IF NOT FOUND THEN RETURN false; END IF;
  INSERT INTO private.member_moderation_audit(actor_id,target_id,action,reason)
    VALUES(actor,target_user_id,CASE WHEN should_suspend THEN 'suspend' ELSE 'restore' END,normalized_reason);
  RETURN true;
END;
$$;
REVOKE ALL ON FUNCTION public.super_admin_set_member_suspension(uuid,boolean,text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.super_admin_set_member_suspension(uuid,boolean,text) TO authenticated;
