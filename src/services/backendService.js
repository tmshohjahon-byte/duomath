// Cloud Backend Service (Supabase Auth + PostgreSQL) — Shared Real-Time Student Database
import { DEFAULT_AVATARS, getCurrentTrophyForGems, getTashkentDateParts } from '../data/trophyCatalog.js';

let supabaseClientCache = null;
let cloudSchemaUpdatePending = false;

// Mehmon (akkauntsiz) rejim: profil shu brauzerda saqlanadi.
const GUEST_SESSION_KEY = 'duomath:guest-session';
const guestProfileKey = (id) => `duomath:guest-profile:${id}`;

function readStoredJson(key) {
  try {
    const raw = typeof localStorage === 'undefined' ? null : localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch (err) {
    return null;
  }
}

function writeStoredJson(key, value) {
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error('Saqlash muvaffaqiyatsiz:', err);
  }
}

function isGuestProfileId(id) {
  return String(id || '').startsWith('guest-');
}

function getEnvConfig() {
  const env = (typeof window !== 'undefined' && window.__ENV__) || {};
  const url = String(env.SUPABASE_URL || '').trim();
  const anonKey = String(env.SUPABASE_ANON_KEY || '').trim();
  const isValid =
    Boolean(url && anonKey) &&
    !url.includes('your-project-id') &&
    !anonKey.includes('your-supabase-anon');
  return { url, anonKey, isValid };
}

function getTodayISODate() {
  return getTashkentDateParts().isoDateStr;
}

function getYesterdayISODate() {
  return getTashkentDateParts(Date.now() - 86400000).isoDateStr;
}

function computeClientStreak(lastActiveDate, currentStreak) {
  const today = getTodayISODate();
  const yesterday = getYesterdayISODate();
  if (!lastActiveDate) return Math.max(1, Number(currentStreak || 1));
  if (lastActiveDate >= today) return Math.max(1, Number(currentStreak || 1));
  if (lastActiveDate === yesterday) return Math.max(1, Number(currentStreak || 0)) + 1;
  return 1;
}

function normalizeProfile(raw, emailFallback = '') {
  if (!raw) return null;
  const baseXp = Number(raw.xp ?? 0);
  const gems = Number(raw.gems ?? 50);
  const autoTrophy = getCurrentTrophyForGems(gems);

  return {
    id: raw.id,
    name: raw.name || "O'quvchi",
    email: emailFallback || raw.email || '',
    avatar: raw.avatar || '🦊',
    xp: baseXp,
    weeklyXp: Number(raw.weekly_xp ?? raw.weeklyXp ?? baseXp),
    monthlyXp: Number(raw.monthly_xp ?? raw.monthlyXp ?? baseXp),
    gems,
    hearts: Number(raw.hearts ?? 5),
    streak: Number(raw.streak ?? 1),
    lastActiveDate: raw.last_active_date || raw.lastActiveDate || getTodayISODate(),
    unlockedLessons: Array.isArray(raw.unlocked_lessons)
      ? raw.unlocked_lessons
      : Array.isArray(raw.unlockedLessons)
      ? raw.unlockedLessons
      : ['1-1'],
    completedLessons: Array.isArray(raw.completed_lessons)
      ? raw.completed_lessons
      : Array.isArray(raw.completedLessons)
      ? raw.completedLessons
      : [],
    recentQuestions: raw.recent_questions || raw.recentQuestions || {},
    mistakesBank: Array.isArray(raw.mistakes_bank)
      ? raw.mistakes_bank
      : Array.isArray(raw.mistakesBank)
      ? raw.mistakesBank
      : [],
    activeTrophy: autoTrophy?.id || raw.active_trophy || null,
    pendingRewards: Array.isArray(raw.pending_rewards)
      ? raw.pending_rewards
      : Array.isArray(raw.pendingRewards)
      ? raw.pendingRewards
      : []
  };
}

function toDbFields(patch) {
  const db = {};
  if (patch.name !== undefined) db.name = patch.name;
  if (patch.avatar !== undefined) db.avatar = patch.avatar;
  if (patch.xp !== undefined) db.xp = Math.max(0, Number(patch.xp));
  if (patch.gems !== undefined) db.gems = Math.max(0, Number(patch.gems));
  if (patch.hearts !== undefined) db.hearts = Math.min(999, Math.max(0, Number(patch.hearts)));
  if (patch.streak !== undefined) db.streak = Math.max(0, Number(patch.streak));
  if (patch.lastActiveDate !== undefined) db.last_active_date = patch.lastActiveDate;
  if (patch.unlockedLessons !== undefined) db.unlocked_lessons = patch.unlockedLessons;
  if (patch.completedLessons !== undefined) db.completed_lessons = patch.completedLessons;
  if (patch.recentQuestions !== undefined) db.recent_questions = patch.recentQuestions;
  if (patch.mistakesBank !== undefined) db.mistakes_bank = patch.mistakesBank;
  return db;
}

const AUTH_TIMEOUT_MS = 15000;

function withTimeout(promise, ms = AUTH_TIMEOUT_MS, message = "Server javob bermadi (vaqt tugadi). Internetni tekshirib qayta urining.") {
  let timerId = null;
  const timeoutPromise = new Promise((_, reject) => {
    timerId = setTimeout(() => reject(new Error(message)), ms);
  });
  return Promise.race([promise, timeoutPromise]).finally(() => {
    if (timerId) clearTimeout(timerId);
  });
}

function isMissingSchemaObjectError(err) {
  const code = String(err?.code || '').toUpperCase();
  const msg = String(err?.message || '').toLowerCase();
  return (
    code === 'PGRST202' ||
    code === 'PGRST204' ||
    code === 'PGRST205' ||
    code === '42703' ||
    code === '42883' ||
    code === '42P01' ||
    msg.includes('could not find the function') ||
    msg.includes('could not find') ||
    msg.includes('does not exist')
  );
}

function translateAuthError(err) {
  const status = Number(err?.status || err?.statusCode || 0);
  const code = String(err?.code || '').toLowerCase();
  const msg = String(err?.message || err || '');
  const lower = msg.toLowerCase();

  if (
    status === 429 ||
    code.includes('rate_limit') ||
    lower.includes('rate limit') ||
    lower.includes('too many requests') ||
    lower.includes('for security purposes') ||
    lower.includes('only request this after')
  ) {
    if (code.includes('email') || lower.includes('email rate limit')) {
      return "Email yuborish limiti vaqtincha to‘ldi (soatiga 2 ta xat cheklovi). Admin Supabase’da 'Confirm email' ni o‘chirib qo‘ysa, hamma cheklovsiz kiradi!";
    }
    const secMatch = lower.match(/after\s+(\d+)\s+second/);
    if (secMatch) {
      return `Juda ko‘p urinish (429). Iltimos, ${secMatch[1]} soniya kutib qayta urining.`;
    }
    return "Juda ko‘p urinish (429). Iltimos, 1 daqiqacha kutib qayta urining.";
  }

  if (
    lower.includes('failed to fetch') ||
    lower.includes('networkerror') ||
    lower.includes('network request failed') ||
    lower.includes('load failed') ||
    lower.includes('vaqt tugadi') ||
    lower.includes('timeout') ||
    lower.includes('timed out') ||
    err?.name === 'AbortError'
  ) {
    return "Internet aloqasi uzildi yoki serverga ulanib bo‘lmadi. Aloqani tekshirib qayta urining.";
  }

  if (lower.includes('invalid login credentials') || code === 'invalid_credentials') {
    return "Gmail yoki parol noto‘g‘ri.";
  }
  if (lower.includes('email not confirmed') || code === 'email_not_confirmed') {
    return "Gmail manzilingiz hali tasdiqlanmagan. Pochtani tekshiring yoki admin tasdiqlashni yoqib/o‘chirib qo‘ysin.";
  }
  if (
    lower.includes('already registered') ||
    lower.includes('user already exists') ||
    code === 'user_already_exists' ||
    code === 'email_exists'
  ) {
    return "Bu Gmail manzili allaqachon ro‘yxatdan o‘tgan. 'Kirish' bo‘limidan kiring.";
  }
  if (lower.includes('password should be at least') || code === 'weak_password') {
    return "Parol kamida 6 ta belgidan iborat bo‘lishi kerak.";
  }
  if (
    code === 'email_address_invalid' ||
    code === 'email_address_not_authorized' ||
    lower.includes('unable to validate email') ||
    lower.includes('invalid email') ||
    /email\s+address.*invalid/i.test(msg)
  ) {
    return "Bu Gmail manzili tizim tomonidan qabul qilinmadi (test/soxta yoki xato manzil). O‘zingizning haqiqiy ishlaydigan Gmail manzilingizni kiriting!";
  }
  if (lower.includes('signup is disabled') || code === 'signup_disabled') {
    return "Hozirda yangi ro‘yxatdan o‘tish vaqtincha o‘chirilgan.";
  }
  if (code === 'validation_failed') {
    return "Kiritilgan ma’lumotlar formati noto‘g‘ri. Gmail va parolni tekshiring.";
  }
  return "Tizim xatoligi yuz berdi. Birozdan so‘ng qayta urining.";
}

function getSupabaseClient() {
  const { url, anonKey, isValid } = getEnvConfig();
  if (!isValid || typeof window === 'undefined' || !window.supabase?.createClient) {
    return null;
  }
  if (!supabaseClientCache) {
    supabaseClientCache = window.supabase.createClient(url, anonKey);
  }
  return supabaseClientCache;
}

function requireCloudClient() {
  const client = getSupabaseClient();
  if (!client) {
    throw new Error("Bulutli baza (Supabase) sozlanmagan. Administrator SUPABASE_URL va SUPABASE_ANON_KEY ni ulashi kerak.");
  }
  return client;
}

async function ensureSupabaseProfileRow(client, user, fallbackMeta = {}) {
  const { data: existing, error: selErr } = await client
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .maybeSingle();

  if (existing && !selErr) {
    return existing;
  }

  const name =
    fallbackMeta.name ||
    user.user_metadata?.name ||
    (user.email ? user.email.split('@')[0] : "O'quvchi");
  const avatar = fallbackMeta.avatar || user.user_metadata?.avatar || '🦊';

  const { data: inserted, error: insErr } = await client
    .from('profiles')
    .upsert(
      {
        id: user.id,
        name,
        avatar,
        xp: 0,
        gems: 50,
        hearts: 5,
        streak: 1,
        last_active_date: getTodayISODate(),
        unlocked_lessons: ['1-1'],
        completed_lessons: [],
        recent_questions: {},
        mistakes_bank: []
      },
      { onConflict: 'id' }
    )
    .select('*')
    .single();

  if (insErr) throw insErr;
  return inserted;
}

async function syncSupabaseDailyStreak(client, user) {
  await ensureSupabaseProfileRow(client, user);
  const { data: rpcRow, error: rpcErr } = await client.rpc('touch_daily_streak');
  if (!rpcErr && rpcRow) {
    cloudSchemaUpdatePending = rpcRow.weekly_xp === undefined || rpcRow.pending_rewards === undefined;
    return normalizeProfile(rpcRow, user.email || '');
  }

  const row = await ensureSupabaseProfileRow(client, user);
  cloudSchemaUpdatePending = row.weekly_xp === undefined || row.pending_rewards === undefined;
  const nextStreak = computeClientStreak(row.last_active_date, row.streak);
  const today = getTodayISODate();
  if (row.last_active_date !== today || row.streak !== nextStreak) {
    const { data: upd } = await client
      .from('profiles')
      .update({ streak: nextStreak, last_active_date: today })
      .eq('id', user.id)
      .select('*')
      .single();
    if (upd) return normalizeProfile(upd, user.email || '');
  }
  return normalizeProfile(row, user.email || '');
}

function buildGuestProfile({ name = '', avatar = '🦊' } = {}) {
  const id = `guest-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  const cleanName = String(name || '').trim();
  return {
    id,
    name: cleanName || 'Mehmon o‘quvchi',
    email: '',
    avatar: avatar || '🦊',
    xp: 0,
    weeklyXp: 0,
    monthlyXp: 0,
    gems: 50,
    hearts: 5,
    streak: 1,
    lastActiveDate: getTodayISODate(),
    unlockedLessons: ['1-1'],
    completedLessons: [],
    recentQuestions: {},
    mistakesBank: [],
    activeTrophy: getCurrentTrophyForGems(50)?.id || null,
    pendingRewards: [],
    isGuest: true
  };
}

function applyGuestStreak(profile) {
  if (!profile) return profile;
  const today = getTodayISODate();
  if (profile.lastActiveDate === today) return profile;
  const next = {
    ...profile,
    streak: computeClientStreak(profile.lastActiveDate, profile.streak),
    lastActiveDate: today
  };
  writeStoredJson(guestProfileKey(next.id), next);
  return next;
}

export const BackendService = {
  isCloudConfigured() {
    return Boolean(getSupabaseClient());
  },

  isGuest(profile) {
    return Boolean(profile?.isGuest) || isGuestProfileId(profile?.id);
  },

  // Akkauntsiz boshlash: barcha natijalar shu brauzerda saqlanadi.
  createGuestProfile(options) {
    const profile = buildGuestProfile(options || {});
    writeStoredJson(guestProfileKey(profile.id), profile);
    writeStoredJson(GUEST_SESSION_KEY, { id: profile.id });
    return profile;
  },

  loadGuestProfile() {
    const session = readStoredJson(GUEST_SESSION_KEY);
    if (!session?.id) return null;
    const profile = readStoredJson(guestProfileKey(session.id));
    if (!profile || !profile.id) return null;
    return applyGuestStreak({ ...profile, isGuest: true });
  },

  isSchemaUpdatePending() {
    return Boolean(getSupabaseClient()) && cloudSchemaUpdatePending;
  },

  async getCurrentSessionProfile() {
    const guest = this.loadGuestProfile();
    if (guest) return guest;

    const client = getSupabaseClient();
    if (!client) return null;
    const { data: { session }, error } = await withTimeout(client.auth.getSession());
    if (error || !session?.user) return null;
    return await withTimeout(syncSupabaseDailyStreak(client, session.user));
  },

  async refreshActiveProfile(currentProfile) {
    if (!currentProfile?.id) return currentProfile;
    const updated = await this.getCurrentSessionProfile();
    return updated || currentProfile;
  },

  async register({ name, email, password, avatar = '🦊' }) {
    const cleanName = String(name || '').trim();
    const cleanEmail = String(email || '').trim().toLowerCase();

    if (cleanName.length < 2) {
      throw new Error("Ism kamida 2 ta harfdan iborat bo‘lishi kerak.");
    }
    if (!cleanEmail || !cleanEmail.includes('@') || !cleanEmail.includes('.')) {
      throw new Error("To‘g‘ri Gmail/email manzilini kiriting.");
    }
    if (!password || password.length < 6) {
      throw new Error("Parol kamida 6 ta belgidan iborat bo‘lishi kerak.");
    }

    const client = requireCloudClient();
    let signUpRes;
    try {
      signUpRes = await withTimeout(
        client.auth.signUp({
          email: cleanEmail,
          password,
          options: {
            emailRedirectTo: typeof window !== 'undefined' ? window.location.origin : undefined,
            data: { name: cleanName, avatar }
          }
        })
      );
    } catch (networkOrTimeoutErr) {
      throw new Error(translateAuthError(networkOrTimeoutErr));
    }

    const { data, error } = signUpRes || {};
    if (error) throw new Error(translateAuthError(error));
    if (data?.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
      throw new Error("Bu Gmail manzili allaqachon ro‘yxatdan o‘tgan.");
    }
    if (!data?.session || !data?.user) {
      return { needsEmailConfirmation: true, email: cleanEmail, profile: null };
    }

    try {
      await withTimeout(ensureSupabaseProfileRow(client, data.user, { name: cleanName, avatar }));
      const profile = await withTimeout(syncSupabaseDailyStreak(client, data.user));
      return { needsEmailConfirmation: false, profile };
    } catch (profileErr) {
      throw new Error(translateAuthError(profileErr));
    }
  },

  async login({ email, password }) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      throw new Error("Gmail manzilini kiriting.");
    }
    if (!password) {
      throw new Error("Parolni kiriting.");
    }

    const client = requireCloudClient();
    let signInRes;
    try {
      signInRes = await withTimeout(
        client.auth.signInWithPassword({ email: cleanEmail, password })
      );
    } catch (networkOrTimeoutErr) {
      throw new Error(translateAuthError(networkOrTimeoutErr));
    }

    const { data, error } = signInRes || {};
    if (error) throw new Error(translateAuthError(error));
    if (!data?.user) throw new Error("Kirishda xatolik yuz berdi.");

    try {
      return await withTimeout(syncSupabaseDailyStreak(client, data.user));
    } catch (profileErr) {
      throw new Error(translateAuthError(profileErr));
    }
  },

  async logout() {
    try {
      if (typeof localStorage !== 'undefined') localStorage.removeItem(GUEST_SESSION_KEY);
    } catch (err) {
      console.error('Mehmon sessiyasi tozalanmadi:', err);
    }
    const client = getSupabaseClient();
    if (!client) return;
    try {
      await withTimeout(client.auth.signOut(), 8000);
    } catch (err) {
      console.warn('Supabase signOut warning:', err);
    }
  },

  async updateProfile(profileId, patch) {
    if (!profileId) return null;

    if (isGuestProfileId(profileId)) {
      const current = readStoredJson(guestProfileKey(profileId)) || buildGuestProfile();
      const next = { ...current, ...patch, id: profileId, isGuest: true };
      writeStoredJson(guestProfileKey(profileId), next);
      return next;
    }

    const client = getSupabaseClient();
    if (!client) return null;

    const { data: { session } } = await client.auth.getSession();
    const authUserId = session?.user?.id;
    if (!authUserId || authUserId !== profileId) {
      console.warn('Blocked profile update: session mismatch');
      return null;
    }

    const { data, error } = await client
      .from('profiles')
      .update(toDbFields(patch))
      .eq('id', authUserId)
      .select('*')
      .single();
    if (error) {
      console.error('Supabase profile update failed:', error);
      return null;
    }
    return normalizeProfile(data);
  },

  async updateAvatar(currentProfile, avatar) {
    if (!currentProfile?.id || !DEFAULT_AVATARS.includes(avatar)) return currentProfile;
    const updated = await this.updateProfile(currentProfile.id, { avatar });
    return updated || { ...currentProfile, avatar };
  },

  async completeLessonProgress(currentProfile, { xpEarned = 0, gemsEarned = 0, unlockedLessons, completedLessons, recentQuestions }) {
    if (!currentProfile?.id) return null;
    const safeXp = Math.max(0, Number(xpEarned || 0));
    const safeGems = Math.max(0, Number(gemsEarned || 0));

    if (isGuestProfileId(currentProfile.id)) {
      return await this.updateProfile(currentProfile.id, {
        xp: Number(currentProfile.xp || 0) + safeXp,
        weeklyXp: Number(currentProfile.weeklyXp ?? currentProfile.xp ?? 0) + safeXp,
        monthlyXp: Number(currentProfile.monthlyXp ?? currentProfile.xp ?? 0) + safeXp,
        gems: Number(currentProfile.gems || 0) + safeGems,
        ...(unlockedLessons !== undefined ? { unlockedLessons } : {}),
        ...(completedLessons !== undefined ? { completedLessons } : {}),
        ...(recentQuestions !== undefined ? { recentQuestions } : {})
      });
    }

    const client = requireCloudClient();

    if (!cloudSchemaUpdatePending) {
      const { data, error } = await withTimeout(
        client.rpc('award_lesson_progress', {
          p_xp_delta: safeXp,
          p_gems_delta: safeGems,
          p_unlocked_lessons: unlockedLessons ?? null,
          p_completed_lessons: completedLessons ?? null,
          p_recent_questions: recentQuestions ?? null
        })
      );

      if (!error && data) {
        return normalizeProfile(data, currentProfile.email);
      }
      if (!isMissingSchemaObjectError(error)) {
        throw new Error(translateAuthError(error));
      }
      cloudSchemaUpdatePending = true;
    }

    const fallbackPatch = {
      xp: currentProfile.xp + safeXp,
      gems: currentProfile.gems + safeGems
    };
    if (unlockedLessons !== undefined) fallbackPatch.unlockedLessons = unlockedLessons;
    if (completedLessons !== undefined) fallbackPatch.completedLessons = completedLessons;
    if (recentQuestions !== undefined) fallbackPatch.recentQuestions = recentQuestions;
    return await this.updateProfile(currentProfile.id, fallbackPatch);
  },

  // Free heart recovery so student gems/trophies never decrease mid-lesson
  async emergencyRefillHearts(currentProfile) {
    if (!currentProfile?.id) return null;
    return await this.updateProfile(currentProfile.id, {
      hearts: Math.max(Number(currentProfile.hearts ?? 0), 5)
    });
  },

  async acknowledgePendingRewards(currentProfile) {
    if (!currentProfile?.id) return currentProfile;
    if (isGuestProfileId(currentProfile.id)) return { ...currentProfile, pendingRewards: [] };
    const client = getSupabaseClient();
    if (!client) return { ...currentProfile, pendingRewards: [] };

    if (!cloudSchemaUpdatePending) {
      const { data, error } = await withTimeout(client.rpc('acknowledge_pending_rewards'));
      if (!error && data) return normalizeProfile(data, currentProfile.email);
    }
    return { ...currentProfile, pendingRewards: [] };
  },

  async recordMistake(currentProfile, question, lessonId, extra = {}) {
    if (!currentProfile?.id || !question?.id) return currentProfile?.mistakesBank || [];
    const currentList = Array.isArray(currentProfile.mistakesBank) ? currentProfile.mistakesBank : [];

    const missedPair = extra?.missedPair || null;
    const mistakeKey = missedPair
      ? `gl::${String(missedPair.en || '').toLowerCase().replace(/[^a-z0-9]+/g, '_')}`
      : (question.reviewKey || question.id);

    const existing = currentList.find(item => item.questionId === mistakeKey);
    const filtered = currentList.filter(item => item.questionId !== mistakeKey);

    const updatedItem = missedPair
      ? {
          questionId: mistakeKey,
          lessonId,
          type: 'glossary_term',
          question: `Lug‘at: «${missedPair.en}» — ${missedPair.uz}`,
          missedPair: { en: missedPair.en, uz: missedPair.uz },
          sourceQuestionId: question.id,
          count: (existing?.count || 0) + 1,
          lastWrongAt: new Date().toISOString()
        }
      : {
          questionId: mistakeKey,
          lessonId,
          type: question.type,
          question: question.question || question.prompt || '',
          missedPair: existing?.missedPair || null,
          count: (existing?.count || 0) + 1,
          lastWrongAt: new Date().toISOString()
        };

    const nextBank = [updatedItem, ...filtered].slice(0, 100);
    await this.updateProfile(currentProfile.id, { mistakesBank: nextBank });
    return nextBank;
  },

  async clearMistake(currentProfile, questionOrKey) {
    if (!currentProfile?.id) return currentProfile?.mistakesBank || [];
    const key =
      typeof questionOrKey === 'string'
        ? questionOrKey
        : questionOrKey?.reviewKey || questionOrKey?.questionId || questionOrKey?.id;
    if (!key) return currentProfile?.mistakesBank || [];

    const currentList = Array.isArray(currentProfile.mistakesBank) ? currentProfile.mistakesBank : [];
    const nextBank = currentList.filter(item => item.questionId !== key);
    if (nextBank.length === currentList.length) return currentList;

    await this.updateProfile(currentProfile.id, { mistakesBank: nextBank });
    return nextBank;
  },

  computeNextRecentQuestions(currentProfile, lessonId, selectedIds, poolSize) {
    const recentMap = { ...(currentProfile?.recentQuestions || {}) };
    const existing = Array.isArray(recentMap[lessonId]) ? recentMap[lessonId] : [];
    const combined = [...new Set([...existing, ...selectedIds])];
    recentMap[lessonId] = combined.length >= poolSize ? selectedIds : combined;
    return recentMap;
  },

  async getLeaderboard() {
    const client = getSupabaseClient();
    // Mehmon rejimida bulut yo‘q — reyting faqat raqiblar bilan ko‘rinadi.
    if (!client) return [];
    let res;
    try {
      if (!cloudSchemaUpdatePending) {
        res = await withTimeout(
          client
            .from('profiles')
            .select('id, name, avatar, xp, weekly_xp, monthly_xp, gems, streak, completed_lessons')
            .order('xp', { ascending: false })
            .limit(200)
        );
      }
    } catch (networkErr) {
      throw new Error(translateAuthError(networkErr));
    }

    let { data, error } = res || {};
    if (cloudSchemaUpdatePending || (error && isMissingSchemaObjectError(error))) {
      cloudSchemaUpdatePending = true;
      const legacyRes = await withTimeout(
        client
          .from('profiles')
          .select('id, name, avatar, xp, gems, streak, completed_lessons')
          .order('xp', { ascending: false })
          .limit(200)
      );
      data = legacyRes?.data;
      error = legacyRes?.error;
    }

    if (error) throw new Error(translateAuthError(error));
    return (data || []).map(row => {
      const gems = Number(row.gems ?? 50);
      const trophy = getCurrentTrophyForGems(gems);
      return {
        id: row.id,
        name: row.name || "O'quvchi",
        avatar: row.avatar || '🦊',
        xp: Number(row.xp ?? 0),
        weeklyXp: Number(row.weekly_xp ?? row.xp ?? 0),
        monthlyXp: Number(row.monthly_xp ?? row.xp ?? 0),
        gems,
        streak: Number(row.streak ?? 1),
        completedCount: Array.isArray(row.completed_lessons) ? row.completed_lessons.length : 0,
        activeTrophy: trophy?.id || null
      };
    });
  },

  async getCompetitionWinners() {
    const client = getSupabaseClient();
    if (!client || cloudSchemaUpdatePending) return [];
    try {
      const { data, error } = await withTimeout(
        client
          .from('competition_winners')
          .select('id, period_type, period_key, user_id, winner_name, winner_avatar, rank, score_xp, reward_gems, reward_hearts, awarded_at')
          .order('awarded_at', { ascending: false })
          .order('rank', { ascending: true })
          .limit(20)
      );
      if (error) {
        if (isMissingSchemaObjectError(error)) {
          cloudSchemaUpdatePending = true;
        }
        return [];
      }
      return data || [];
    } catch {
      return [];
    }
  }
};
