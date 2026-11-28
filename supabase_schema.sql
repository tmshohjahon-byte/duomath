-- DuoMath (Matematika Part 1) — Supabase PostgreSQL Schema (Yangilangan Xavfsiz Versiya)
-- DIQQAT: Mavjud foydalanuvchilar, XP, olmoslar va sessiyalar SAQLANIB QOLADI (hech kim 0 ga tushmaydi).

-- 0. Ichki (API ga ochilmagan) xizmat sxemasi
CREATE SCHEMA IF NOT EXISTS private;
REVOKE ALL ON SCHEMA private FROM PUBLIC;
GRANT USAGE ON SCHEMA private TO authenticated;

-- 1. O'quvchilar profili va progressi jadvali
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL DEFAULT 'O''quvchi',
  avatar text NOT NULL DEFAULT '🦊',
  xp integer NOT NULL DEFAULT 0 CHECK (xp >= 0),
  weekly_xp integer NOT NULL DEFAULT 0 CHECK (weekly_xp >= 0),
  monthly_xp integer NOT NULL DEFAULT 0 CHECK (monthly_xp >= 0),
  gems integer NOT NULL DEFAULT 50 CHECK (gems >= 0),
  hearts integer NOT NULL DEFAULT 5 CHECK (hearts >= 0 AND hearts <= 999),
  streak integer NOT NULL DEFAULT 1 CHECK (streak >= 0),
  last_active_date date NOT NULL DEFAULT ((now() AT TIME ZONE 'Asia/Tashkent')::date),
  unlocked_lessons jsonb NOT NULL DEFAULT '["1-1"]'::jsonb,
  completed_lessons jsonb NOT NULL DEFAULT '[]'::jsonb,
  recent_questions jsonb NOT NULL DEFAULT '{}'::jsonb,
  mistakes_bank jsonb NOT NULL DEFAULT '[]'::jsonb,
  active_trophy text DEFAULT NULL,
  pending_rewards jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 1.1 Mavjud jadvalga ma'lumotlarni o'chirmasdan yangi ustunlarni qo'shish
DO $$
DECLARE
  v_had_weekly boolean;
BEGIN
  SELECT EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'profiles'
      AND column_name = 'weekly_xp'
  ) INTO v_had_weekly;

  IF NOT v_had_weekly THEN
    ALTER TABLE public.profiles
      ADD COLUMN weekly_xp integer NOT NULL DEFAULT 0 CHECK (weekly_xp >= 0),
      ADD COLUMN monthly_xp integer NOT NULL DEFAULT 0 CHECK (monthly_xp >= 0);

    -- Hozirgacha yig'ilgan XP ni joriy hafta va oyga saqlab o'tkazish
    UPDATE public.profiles
    SET weekly_xp = COALESCE(xp, 0),
        monthly_xp = COALESCE(xp, 0)
    WHERE xp > 0;
  END IF;
END $$;

ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS active_trophy text DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS pending_rewards jsonb NOT NULL DEFAULT '[]'::jsonb;

-- Haftalik 4-5-o'rin mukofoti (+20 ❤️) sig'ishi uchun yurakcha limitini kengaytirish
ALTER TABLE public.profiles DROP CONSTRAINT IF EXISTS profiles_hearts_check;
ALTER TABLE public.profiles ADD CONSTRAINT profiles_hearts_check CHECK (hearts >= 0 AND hearts <= 999);

CREATE INDEX IF NOT EXISTS profiles_xp_desc_idx ON public.profiles (xp DESC);
CREATE INDEX IF NOT EXISTS profiles_weekly_xp_desc_idx ON public.profiles (weekly_xp DESC, updated_at ASC);
CREATE INDEX IF NOT EXISTS profiles_monthly_xp_desc_idx ON public.profiles (monthly_xp DESC, updated_at ASC);

-- 2. Olmos soniga qarab kubok darajasini avtomatik hisoblash (25 ta o'zbekcha pog'ona, sotib olinmaydi!)
CREATE OR REPLACE FUNCTION public.gems_to_trophy(p_gems integer)
RETURNS text
LANGUAGE sql
IMMUTABLE
SET search_path = public
AS $$
  SELECT CASE
    WHEN COALESCE(p_gems, 0) >= 55000 THEN 'afsona_mutlaq'
    WHEN COALESCE(p_gems, 0) >= 42000 THEN 'afsona_toj'
    WHEN COALESCE(p_gems, 0) >= 32000 THEN 'olmos_xorazmiy'
    WHEN COALESCE(p_gems, 0) >= 25000 THEN 'olmos_tiniq'
    WHEN COALESCE(p_gems, 0) >= 20500 THEN 'feruza_osmon'
    WHEN COALESCE(p_gems, 0) >= 17000 THEN 'zumrad_ziyo'
    WHEN COALESCE(p_gems, 0) >= 14000 THEN 'zumrad_yulduz'
    WHEN COALESCE(p_gems, 0) >= 11500 THEN 'yoqut_shohona'
    WHEN COALESCE(p_gems, 0) >= 9200  THEN 'yoqut_nishon'
    WHEN COALESCE(p_gems, 0) >= 7500  THEN 'oltin_buyuk'
    WHEN COALESCE(p_gems, 0) >= 6000  THEN 'oltin_zafar'
    WHEN COALESCE(p_gems, 0) >= 4800  THEN 'oltin_toj'
    WHEN COALESCE(p_gems, 0) >= 3800  THEN 'oltin_kichik'
    WHEN COALESCE(p_gems, 0) >= 3100  THEN 'kumush_oliy'
    WHEN COALESCE(p_gems, 0) >= 2500  THEN 'kumush_qadah'
    WHEN COALESCE(p_gems, 0) >= 2000  THEN 'kumush_asosiy'
    WHEN COALESCE(p_gems, 0) >= 1600  THEN 'kumush_yulduz'
    WHEN COALESCE(p_gems, 0) >= 1250  THEN 'bronza_oliy'
    WHEN COALESCE(p_gems, 0) >= 950   THEN 'bronza_yulduz'
    WHEN COALESCE(p_gems, 0) >= 700   THEN 'bronza_jangchi'
    WHEN COALESCE(p_gems, 0) >= 500   THEN 'bronza_kichik'
    WHEN COALESCE(p_gems, 0) >= 360   THEN 'mis_usta'
    WHEN COALESCE(p_gems, 0) >= 240   THEN 'mis_qalqon'
    WHEN COALESCE(p_gems, 0) >= 140   THEN 'mis_sayqal'
    WHEN COALESCE(p_gems, 0) >= 60    THEN 'mis_boshlangich'
    ELSE NULL
  END;
$$;

-- Eski do'kon funksiyalari qolgan bo'lsa tozalash
DROP FUNCTION IF EXISTS public.purchase_shop_item(text, text);
DROP FUNCTION IF EXISTS public.equip_cosmetic(text, text);

-- 3. Musobaqalar holati va g'oliblar tarixi jadvallari
CREATE TABLE IF NOT EXISTS private.competition_state (
  period_type text PRIMARY KEY CHECK (period_type IN ('weekly', 'monthly')),
  current_period_key text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

DO $$
DECLARE
  v_today date := (now() AT TIME ZONE 'Asia/Tashkent')::date;
BEGIN
  INSERT INTO private.competition_state (period_type, current_period_key)
  VALUES
    ('weekly', to_char(v_today, 'IYYY-"W"IW')),
    ('monthly', to_char(v_today, 'YYYY-MM'))
  ON CONFLICT (period_type) DO NOTHING;
END $$;

CREATE TABLE IF NOT EXISTS public.competition_winners (
  id bigserial PRIMARY KEY,
  period_type text NOT NULL CHECK (period_type IN ('weekly', 'monthly')),
  period_key text NOT NULL,
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  winner_name text NOT NULL DEFAULT 'O''quvchi',
  winner_avatar text NOT NULL DEFAULT '🦊',
  rank integer NOT NULL CHECK (rank >= 1 AND rank <= 5),
  score_xp integer NOT NULL DEFAULT 0,
  reward_gems integer NOT NULL DEFAULT 0,
  reward_hearts integer NOT NULL DEFAULT 0,
  awarded_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (period_type, period_key, user_id),
  UNIQUE (period_type, period_key, rank)
);

CREATE INDEX IF NOT EXISTS competition_winners_lookup_idx
  ON public.competition_winners (period_type, period_key DESC, rank ASC);
CREATE INDEX IF NOT EXISTS competition_winners_user_id_idx
  ON public.competition_winners (user_id);

-- 4. updated_at ustunini avtomatik yangilash
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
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

-- 5. Yangi foydalanuvchi ro'yxatdan o'tganda avtomatik profil yaratish (private sxemada)
CREATE OR REPLACE FUNCTION private.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_name text;
  v_avatar text;
  v_today date := (now() AT TIME ZONE 'Asia/Tashkent')::date;
BEGIN
  v_name := COALESCE(
    NULLIF(btrim(NEW.raw_user_meta_data->>'name'), ''),
    NULLIF(split_part(COALESCE(NEW.email, ''), '@', 1), ''),
    'O''quvchi'
  );
  v_avatar := COALESCE(NULLIF(btrim(NEW.raw_user_meta_data->>'avatar'), ''), '🦊');

  INSERT INTO public.profiles (
    id, name, avatar, xp, weekly_xp, monthly_xp, gems, hearts, streak,
    last_active_date, unlocked_lessons, completed_lessons, recent_questions, mistakes_bank,
    active_trophy, pending_rewards
  )
  VALUES (
    NEW.id, v_name, v_avatar, 0, 0, 0, 50, 5, 1,
    v_today, '["1-1"]'::jsonb, '[]'::jsonb, '{}'::jsonb, '[]'::jsonb,
    NULL, '[]'::jsonb
  )
  ON CONFLICT (id) DO NOTHING;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION private.handle_new_user();

REVOKE ALL ON FUNCTION private.handle_new_user() FROM PUBLIC, anon, authenticated;
DROP FUNCTION IF EXISTS public.handle_new_user();

-- 6. Haftalik va Oylik musobaqalarni atomik yakunlash va mukofotlash (private sxema)
-- Haftalik mukofotlar (2x): 1=+60💎, 2=+40💎, 3=+20💎, 4-5=+20❤️
-- Oylik mukofotlar (2x):    1=+200💎, 2=+140💎, 3=+100💎, 4-5=+60💎
CREATE OR REPLACE FUNCTION private.settle_competitions_internal()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, private
AS $$
DECLARE
  v_uid uuid := (select auth.uid());
  v_today date := (now() AT TIME ZONE 'Asia/Tashkent')::date;
  v_current_week text := to_char(v_today, 'IYYY-"W"IW');
  v_current_month text := to_char(v_today, 'YYYY-MM');
  v_state_week record;
  v_state_month record;
  v_rec record;
  v_gems integer;
  v_hearts integer;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Avtorizatsiya talab qilinadi';
  END IF;

  -- A) HAFTALIK LIGA YAKUNLASH
  SELECT * INTO v_state_week
  FROM private.competition_state
  WHERE period_type = 'weekly'
  FOR UPDATE;

  IF NOT FOUND THEN
    INSERT INTO private.competition_state (period_type, current_period_key)
    VALUES ('weekly', v_current_week)
    ON CONFLICT (period_type) DO NOTHING;
  ELSIF v_state_week.current_period_key <> v_current_week THEN
    FOR v_rec IN (
      SELECT id, name, avatar, weekly_xp,
             ROW_NUMBER() OVER (ORDER BY weekly_xp DESC, updated_at ASC) AS rnk
      FROM public.profiles
      WHERE weekly_xp > 0
      ORDER BY weekly_xp DESC, updated_at ASC
      LIMIT 5
    ) LOOP
      v_gems := CASE v_rec.rnk WHEN 1 THEN 60 WHEN 2 THEN 40 WHEN 3 THEN 20 ELSE 0 END;
      v_hearts := CASE WHEN v_rec.rnk IN (4, 5) THEN 20 ELSE 0 END;

      INSERT INTO public.competition_winners (
        period_type, period_key, user_id, winner_name, winner_avatar, rank, score_xp, reward_gems, reward_hearts
      )
      VALUES (
        'weekly', v_state_week.current_period_key, v_rec.id, v_rec.name, v_rec.avatar,
        v_rec.rnk, v_rec.weekly_xp, v_gems, v_hearts
      )
      ON CONFLICT DO NOTHING;

      IF FOUND THEN
        UPDATE public.profiles
        SET gems = gems + v_gems,
            active_trophy = public.gems_to_trophy(gems + v_gems),
            hearts = LEAST(999, hearts + v_hearts),
            pending_rewards = COALESCE(pending_rewards, '[]'::jsonb) || jsonb_build_array(
              jsonb_build_object(
                'id', 'weekly_' || v_state_week.current_period_key || '_' || v_rec.rnk,
                'periodType', 'weekly',
                'periodKey', v_state_week.current_period_key,
                'rank', v_rec.rnk,
                'scoreXp', v_rec.weekly_xp,
                'gems', v_gems,
                'hearts', v_hearts,
                'createdAt', now()
              )
            )
        WHERE id = v_rec.id;
      END IF;
    END LOOP;

    UPDATE public.profiles SET weekly_xp = 0 WHERE weekly_xp > 0;
    UPDATE private.competition_state
    SET current_period_key = v_current_week, updated_at = now()
    WHERE period_type = 'weekly';
  END IF;

  -- B) OYLIK MUSOBAQA YAKUNLASH
  SELECT * INTO v_state_month
  FROM private.competition_state
  WHERE period_type = 'monthly'
  FOR UPDATE;

  IF NOT FOUND THEN
    INSERT INTO private.competition_state (period_type, current_period_key)
    VALUES ('monthly', v_current_month)
    ON CONFLICT (period_type) DO NOTHING;
  ELSIF v_state_month.current_period_key <> v_current_month THEN
    FOR v_rec IN (
      SELECT id, name, avatar, monthly_xp,
             ROW_NUMBER() OVER (ORDER BY monthly_xp DESC, updated_at ASC) AS rnk
      FROM public.profiles
      WHERE monthly_xp > 0
      ORDER BY monthly_xp DESC, updated_at ASC
      LIMIT 5
    ) LOOP
      v_gems := CASE v_rec.rnk WHEN 1 THEN 200 WHEN 2 THEN 140 WHEN 3 THEN 100 ELSE 60 END;

      INSERT INTO public.competition_winners (
        period_type, period_key, user_id, winner_name, winner_avatar, rank, score_xp, reward_gems, reward_hearts
      )
      VALUES (
        'monthly', v_state_month.current_period_key, v_rec.id, v_rec.name, v_rec.avatar,
        v_rec.rnk, v_rec.monthly_xp, v_gems, 0
      )
      ON CONFLICT DO NOTHING;

      IF FOUND THEN
        UPDATE public.profiles
        SET gems = gems + v_gems,
            active_trophy = public.gems_to_trophy(gems + v_gems),
            pending_rewards = COALESCE(pending_rewards, '[]'::jsonb) || jsonb_build_array(
              jsonb_build_object(
                'id', 'monthly_' || v_state_month.current_period_key || '_' || v_rec.rnk,
                'periodType', 'monthly',
                'periodKey', v_state_month.current_period_key,
                'rank', v_rec.rnk,
                'scoreXp', v_rec.monthly_xp,
                'gems', v_gems,
                'hearts', 0,
                'createdAt', now()
              )
            )
        WHERE id = v_rec.id;
      END IF;
    END LOOP;

    UPDATE public.profiles SET monthly_xp = 0 WHERE monthly_xp > 0;
    UPDATE private.competition_state
    SET current_period_key = v_current_month, updated_at = now()
    WHERE period_type = 'monthly';
  END IF;
END;
$$;

REVOKE ALL ON FUNCTION private.settle_competitions_internal() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION private.settle_competitions_internal() TO authenticated;

-- 7. Kunlik streak va musobaqalarni sinxronlash (RPC)
CREATE OR REPLACE FUNCTION public.touch_daily_streak()
RETURNS public.profiles
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public, private
AS $$
DECLARE
  v_uid uuid := (select auth.uid());
  v_today date := (now() AT TIME ZONE 'Asia/Tashkent')::date;
  v_profile public.profiles;
  v_next_streak integer;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Avtorizatsiya talab qilinadi';
  END IF;

  PERFORM private.settle_competitions_internal();

  SELECT * INTO v_profile FROM public.profiles WHERE id = v_uid FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Profil topilmadi';
  END IF;

  IF v_profile.last_active_date IS NULL THEN
    v_next_streak := GREATEST(COALESCE(v_profile.streak, 0), 1);
  ELSIF v_profile.last_active_date >= v_today THEN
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

REVOKE ALL ON FUNCTION public.touch_daily_streak() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.touch_daily_streak() TO authenticated;

-- 8. Dars yoki Review tugaganda XP (umumiy, haftalik, oylik), olmos va avtomatik kubokni oshirish (RPC)
CREATE OR REPLACE FUNCTION public.award_lesson_progress(
  p_xp_delta integer,
  p_gems_delta integer,
  p_unlocked_lessons jsonb DEFAULT NULL,
  p_completed_lessons jsonb DEFAULT NULL,
  p_recent_questions jsonb DEFAULT NULL
)
RETURNS public.profiles
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public, private
AS $$
DECLARE
  v_uid uuid := (select auth.uid());
  v_xp integer := GREATEST(0, LEAST(COALESCE(p_xp_delta, 0), 250));
  v_gems integer := GREATEST(0, LEAST(COALESCE(p_gems_delta, 0), 150));
  v_profile public.profiles;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Avtorizatsiya talab qilinadi';
  END IF;

  PERFORM private.settle_competitions_internal();

  UPDATE public.profiles
  SET xp = xp + v_xp,
      weekly_xp = weekly_xp + v_xp,
      monthly_xp = monthly_xp + v_xp,
      gems = gems + v_gems,
      active_trophy = public.gems_to_trophy(gems + v_gems),
      unlocked_lessons = COALESCE(p_unlocked_lessons, unlocked_lessons),
      completed_lessons = COALESCE(p_completed_lessons, completed_lessons),
      recent_questions = COALESCE(p_recent_questions, recent_questions)
  WHERE id = v_uid
  RETURNING * INTO v_profile;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Profil topilmadi';
  END IF;

  RETURN v_profile;
END;
$$;

REVOKE ALL ON FUNCTION public.award_lesson_progress(integer, integer, jsonb, jsonb, jsonb) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.award_lesson_progress(integer, integer, jsonb, jsonb, jsonb) TO authenticated;

-- 9. Jonlarni bepul tiklash (olmos kamayib kubok pasaymasligi uchun)
CREATE OR REPLACE FUNCTION public.emergency_refill_hearts()
RETURNS public.profiles
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $$
DECLARE
  v_uid uuid := (select auth.uid());
  v_profile public.profiles;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Avtorizatsiya talab qilinadi';
  END IF;

  UPDATE public.profiles
  SET hearts = GREATEST(COALESCE(hearts, 0), 5)
  WHERE id = v_uid
  RETURNING * INTO v_profile;

  RETURN v_profile;
END;
$$;

REVOKE ALL ON FUNCTION public.emergency_refill_hearts() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.emergency_refill_hearts() TO authenticated;

-- 10. Musobaqa sovrinlari oynasini tasdiqlab yopish (RPC)
CREATE OR REPLACE FUNCTION public.acknowledge_pending_rewards()
RETURNS public.profiles
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $$
DECLARE
  v_uid uuid := (select auth.uid());
  v_profile public.profiles;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Avtorizatsiya talab qilinadi';
  END IF;

  UPDATE public.profiles SET pending_rewards = '[]'::jsonb WHERE id = v_uid RETURNING * INTO v_profile;
  RETURN v_profile;
END;
$$;

REVOKE ALL ON FUNCTION public.acknowledge_pending_rewards() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.acknowledge_pending_rewards() TO authenticated;

-- 11. Row Level Security (RLS) qoidalari
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.profiles FROM anon;
GRANT SELECT, INSERT, UPDATE ON public.profiles TO authenticated;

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
  WITH CHECK ((select auth.uid()) = id);

DROP POLICY IF EXISTS profiles_update_own ON public.profiles;
CREATE POLICY profiles_update_own
  ON public.profiles
  FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = id)
  WITH CHECK ((select auth.uid()) = id);

ALTER TABLE public.competition_winners ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.competition_winners FROM anon;
GRANT SELECT ON public.competition_winners TO authenticated;

DROP POLICY IF EXISTS winners_select_authenticated ON public.competition_winners;
CREATE POLICY winners_select_authenticated
  ON public.competition_winners
  FOR SELECT
  TO authenticated
  USING (true);

-- 12. Test paytida yaratilgan demo akkauntni tozalash (haqiqiy o'quvchilarga tegilmaydi)
DELETE FROM auth.users WHERE email IN ('duomath.test.20261127@gmail.com');
