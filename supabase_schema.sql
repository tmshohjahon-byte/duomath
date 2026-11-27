-- DuoMath (Matematika Part 1) — Supabase PostgreSQL Schema
-- Ushbu faylni Supabase -> SQL Editor bo'limiga nusxalab "Run" tugmasini bosing.

-- 1. O'quvchilar profili va progressi jadvali
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL DEFAULT 'O''quvchi',
  avatar text NOT NULL DEFAULT '🦊',
  xp integer NOT NULL DEFAULT 0 CHECK (xp >= 0),
  gems integer NOT NULL DEFAULT 50 CHECK (gems >= 0),
  hearts integer NOT NULL DEFAULT 5 CHECK (hearts >= 0 AND hearts <= 5),
  streak integer NOT NULL DEFAULT 1 CHECK (streak >= 0),
  last_active_date date NOT NULL DEFAULT CURRENT_DATE,
  unlocked_lessons jsonb NOT NULL DEFAULT '["1-1"]'::jsonb,
  completed_lessons jsonb NOT NULL DEFAULT '[]'::jsonb,
  recent_questions jsonb NOT NULL DEFAULT '{}'::jsonb,
  mistakes_bank jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS profiles_xp_desc_idx ON public.profiles (xp DESC);

-- 2. updated_at ustunini avtomatik yangilash
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS profiles_set_updated_at ON public.profiles;
CREATE TRIGGER profiles_set_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- 3. Yangi foydalanuvchi ro'yxatdan o'tganda avtomatik profil yaratish
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_name text;
  v_avatar text;
BEGIN
  v_name := COALESCE(
    NULLIF(btrim(NEW.raw_user_meta_data->>'name'), ''),
    NULLIF(split_part(COALESCE(NEW.email, ''), '@', 1), ''),
    'O''quvchi'
  );
  v_avatar := COALESCE(NULLIF(btrim(NEW.raw_user_meta_data->>'avatar'), ''), '🦊');

  INSERT INTO public.profiles (
    id,
    name,
    avatar,
    xp,
    gems,
    hearts,
    streak,
    last_active_date,
    unlocked_lessons,
    completed_lessons,
    recent_questions,
    mistakes_bank
  )
  VALUES (
    NEW.id,
    v_name,
    v_avatar,
    0,
    50,
    5,
    1,
    CURRENT_DATE,
    '["1-1"]'::jsonb,
    '[]'::jsonb,
    '{}'::jsonb,
    '[]'::jsonb
  )
  ON CONFLICT (id) DO NOTHING;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- 4. Server sanasi bo'yicha kunlik streak hisoblash (RPC)
CREATE OR REPLACE FUNCTION public.touch_daily_streak()
RETURNS public.profiles
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_today date := CURRENT_DATE;
  v_profile public.profiles;
  v_next_streak integer;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Avtorizatsiya talab qilinadi';
  END IF;

  SELECT *
  INTO v_profile
  FROM public.profiles
  WHERE id = v_uid
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Profil topilmadi';
  END IF;

  IF v_profile.last_active_date IS NULL THEN
    v_next_streak := GREATEST(COALESCE(v_profile.streak, 0), 1);
  ELSIF v_profile.last_active_date = v_today THEN
    RETURN v_profile;
  ELSIF v_profile.last_active_date = (v_today - 1) THEN
    v_next_streak := GREATEST(COALESCE(v_profile.streak, 0), 0) + 1;
  ELSE
    v_next_streak := 1;
  END IF;

  UPDATE public.profiles
  SET streak = v_next_streak,
      last_active_date = v_today
  WHERE id = v_uid
  RETURNING * INTO v_profile;

  RETURN v_profile;
END;
$$;

GRANT EXECUTE ON FUNCTION public.touch_daily_streak() TO authenticated;

-- 5. Row Level Security (RLS) qoidalari
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS profiles_select_authenticated ON public.profiles;
CREATE POLICY profiles_select_authenticated
  ON public.profiles
  FOR SELECT
  TO authenticated
  USING (true);

DROP POLICY IF EXISTS profiles_insert_own ON public.profiles;
CREATE POLICY profiles_insert_own
  ON public.profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS profiles_update_own ON public.profiles;
CREATE POLICY profiles_update_own
  ON public.profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);
