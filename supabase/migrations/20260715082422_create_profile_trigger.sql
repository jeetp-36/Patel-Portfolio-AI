/*
# Auto-create profile on user signup

## Overview
When a new user registers via Supabase Auth (email/password or OAuth),
this trigger automatically creates a corresponding row in the profiles table.

## Function
- `handle_new_user()`: SECURITY DEFINER so it can insert into profiles
  regardless of the caller's RLS permissions (the anon/authenticated user
  wouldn't be able to INSERT into profiles before their session is established).
- Extracts full_name and avatar_url from user_metadata (set by OAuth providers
  or the signup form).
- Falls back to email prefix for full_name if not provided.

## Trigger
- Fires AFTER INSERT on auth.users.
- FOR EACH ROW.
*/

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, avatar_url, bio, provider)
  VALUES (
    NEW.id,
    COALESCE(
      NEW.raw_user_meta_data ->> 'full_name',
      NEW.raw_user_meta_data ->> 'name',
      split_part(NEW.email, '@', 1)
    ),
    COALESCE(NEW.raw_user_meta_data ->> 'avatar_url', ''),
    '',
    COALESCE(NEW.raw_app_meta_data ->> 'provider', 'email')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
