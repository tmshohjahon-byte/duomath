// Cloud (Supabase Auth + PostgreSQL) & Secure Local Demo Backend Service

const LOCAL_ACCOUNTS_KEY = 'duomath_auth_accounts_v1';
const LOCAL_PROFILES_KEY = 'duomath_auth_profiles_v1';
const LOCAL_SESSION_KEY = 'duomath_auth_session_v1';

let supabaseClientCache = null;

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
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayISODate() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function computeClientStreak(lastActiveDate, currentStreak) {
  const today = getTodayISODate();
  const yesterday = getYesterdayISODate();
  if (!lastActiveDate) return Math.max(1, Number(currentStreak || 1));
  if (lastActiveDate === today) return Math.max(1, Number(currentStreak || 1));
  if (lastActiveDate === yesterday) return Math.max(1, Number(currentStreak || 0)) + 1;
  return 1;
}

function normalizeProfile(raw, emailFallback = '') {
  if (!raw) return null;
  return {
    id: raw.id,
    name: raw.name || "O'quvchi",
    email: emailFallback || raw.email || '',
    avatar: raw.avatar || '🦊',
    xp: Number(raw.xp ?? 0),
    gems: Number(raw.gems ?? 50),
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
      : []
  };
}

function toDbFields(patch) {
  const db = {};
  if (patch.name !== undefined) db.name = patch.name;
  if (patch.avatar !== undefined) db.avatar = patch.avatar;
  if (patch.xp !== undefined) db.xp = Math.max(0, Number(patch.xp));
  if (patch.gems !== undefined) db.gems = Math.max(0, Number(patch.gems));
  if (patch.hearts !== undefined) db.hearts = Math.min(5, Math.max(0, Number(patch.hearts)));
  if (patch.streak !== undefined) db.streak = Math.max(0, Number(patch.streak));
  if (patch.lastActiveDate !== undefined) db.last_active_date = patch.lastActiveDate;
  if (patch.unlockedLessons !== undefined) db.unlocked_lessons = patch.unlockedLessons;
  if (patch.completedLessons !== undefined) db.completed_lessons = patch.completedLessons;
  if (patch.recentQuestions !== undefined) db.recent_questions = patch.recentQuestions;
  if (patch.mistakesBank !== undefined) db.mistakes_bank = patch.mistakesBank;
  return db;
}

function randomSalt() {
  const arr = new Uint8Array(16);
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(arr);
  } else {
    for (let i = 0; i < arr.length; i++) arr[i] = Math.floor(Math.random() * 256);
  }
  return Array.from(arr, b => b.toString(16).padStart(2, '0')).join('');
}

async function hashPassword(password, salt) {
  const input = `${salt}:${password}`;
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const bytes = new TextEncoder().encode(input);
    const digest = await window.crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('');
  }
  // Fallback salted hash when crypto.subtle is unavailable on non-HTTPS LAN origins
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < input.length; i++) {
    const c = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 0x01000193);
    h2 = Math.imul(h2 ^ (c + i), 0x85ebca6b);
  }
  return `${(h1 >>> 0).toString(16).padStart(8, '0')}${(h2 >>> 0).toString(16).padStart(8, '0')}`;
}

function readJsonStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJsonStorage(key, val) {
  localStorage.setItem(key, JSON.stringify(val));
}

function translateAuthError(err) {
  const msg = String(err?.message || err || '');
  const lower = msg.toLowerCase();
  if (lower.includes('invalid login credentials')) return "Gmail yoki parol noto‘g‘ri.";
  if (lower.includes('email not confirmed')) return "Gmail manzilingiz hali tasdiqlanmagan. Pochtani tekshiring.";
  if (lower.includes('already registered') || lower.includes('user already exists')) {
    return "Bu Gmail manzili allaqachon ro‘yxatdan o‘tgan.";
  }
  if (lower.includes('password should be at least')) {
    return "Parol kamida 6 ta belgidan iborat bo‘lishi kerak.";
  }
  if (lower.includes('unable to validate email')) {
    return "To‘g‘ri Gmail/email manzilini kiriting.";
  }
  if (lower.includes('rate limit') || lower.includes('too many requests')) {
    return "Juda ko‘p urinish. Biroz kutib qayta urining.";
  }
  return msg || "Kutilmagan xatolik yuz berdi.";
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
    return normalizeProfile(rpcRow, user.email || '');
  }
  // Fallback if SQL RPC hasn't been deployed yet
  const row = await ensureSupabaseProfileRow(client, user);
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

export const BackendService = {
  isCloudConfigured() {
    return Boolean(getSupabaseClient());
  },

  async getCurrentSessionProfile() {
    const client = getSupabaseClient();
    if (client) {
      const { data: { session }, error } = await client.auth.getSession();
      if (error || !session?.user) return null;
      return await syncSupabaseDailyStreak(client, session.user);
    }

    // Secure Local Demo Mode fallback (only when .env keys are not provided)
    const sess = readJsonStorage(LOCAL_SESSION_KEY, null);
    if (!sess?.userId) return null;
    const profiles = readJsonStorage(LOCAL_PROFILES_KEY, {});
    const row = profiles[sess.userId];
    if (!row) return null;

    const today = getTodayISODate();
    const nextStreak = computeClientStreak(row.last_active_date, row.streak);
    if (row.last_active_date !== today || row.streak !== nextStreak) {
      row.streak = nextStreak;
      row.last_active_date = today;
      profiles[sess.userId] = row;
      writeJsonStorage(LOCAL_PROFILES_KEY, profiles);
    }
    return normalizeProfile(row, sess.email || '');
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

    const client = getSupabaseClient();
    if (client) {
      const { data, error } = await client.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          data: { name: cleanName, avatar }
        }
      });
      if (error) throw new Error(translateAuthError(error));
      if (data?.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
        throw new Error("Bu Gmail manzili allaqachon ro‘yxatdan o‘tgan.");
      }
      if (!data?.session || !data?.user) {
        return { needsEmailConfirmation: true, email: cleanEmail, profile: null };
      }
      await ensureSupabaseProfileRow(client, data.user, { name: cleanName, avatar });
      const profile = await syncSupabaseDailyStreak(client, data.user);
      return { needsEmailConfirmation: false, profile };
    }

    // Local Demo Fallback
    const accounts = readJsonStorage(LOCAL_ACCOUNTS_KEY, {});
    if (accounts[cleanEmail]) {
      throw new Error("Bu Gmail manzili allaqachon ro‘yxatdan o‘tgan.");
    }

    const userId = `local_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const salt = randomSalt();
    const passwordHash = await hashPassword(password, salt);

    accounts[cleanEmail] = {
      id: userId,
      email: cleanEmail,
      name: cleanName,
      avatar,
      salt,
      passwordHash
    };
    writeJsonStorage(LOCAL_ACCOUNTS_KEY, accounts);

    const profiles = readJsonStorage(LOCAL_PROFILES_KEY, {});
    profiles[userId] = {
      id: userId,
      name: cleanName,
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
    };
    writeJsonStorage(LOCAL_PROFILES_KEY, profiles);
    writeJsonStorage(LOCAL_SESSION_KEY, { userId, email: cleanEmail });

    return {
      needsEmailConfirmation: false,
      profile: normalizeProfile(profiles[userId], cleanEmail)
    };
  },

  async login({ email, password }) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      throw new Error("Gmail manzilini kiriting.");
    }
    if (!password) {
      throw new Error("Parolni kiriting.");
    }

    const client = getSupabaseClient();
    if (client) {
      const { data, error } = await client.auth.signInWithPassword({
        email: cleanEmail,
        password
      });
      if (error) throw new Error(translateAuthError(error));
      if (!data?.user) throw new Error("Kirishda xatolik yuz berdi.");
      return await syncSupabaseDailyStreak(client, data.user);
    }

    // Local Demo Fallback
    const accounts = readJsonStorage(LOCAL_ACCOUNTS_KEY, {});
    const account = accounts[cleanEmail];
    if (!account) {
      throw new Error("Gmail yoki parol noto‘g‘ri.");
    }
    const checkHash = await hashPassword(password, account.salt);
    if (checkHash !== account.passwordHash) {
      throw new Error("Gmail yoki parol noto‘g‘ri.");
    }

    writeJsonStorage(LOCAL_SESSION_KEY, { userId: account.id, email: cleanEmail });
    return await this.getCurrentSessionProfile();
  },

  async logout() {
    const client = getSupabaseClient();
    if (client) {
      await client.auth.signOut();
    } else {
      localStorage.removeItem(LOCAL_SESSION_KEY);
    }
  },

  async updateProfile(profileId, patch) {
    if (!profileId) return null;
    const dbPatch = toDbFields(patch);
    const client = getSupabaseClient();

    if (client) {
      const { data, error } = await client
        .from('profiles')
        .update(dbPatch)
        .eq('id', profileId)
        .select('*')
        .single();
      if (error) {
        console.error('Supabase profile update failed:', error);
        return null;
      }
      return normalizeProfile(data);
    }

    const profiles = readJsonStorage(LOCAL_PROFILES_KEY, {});
    const existing = profiles[profileId];
    if (!existing) return null;
    const updated = { ...existing, ...dbPatch };
    profiles[profileId] = updated;
    writeJsonStorage(LOCAL_PROFILES_KEY, profiles);
    const sess = readJsonStorage(LOCAL_SESSION_KEY, null);
    return normalizeProfile(updated, sess?.email || '');
  },

  async recordMistake(currentProfile, question, lessonId) {
    if (!currentProfile?.id || !question?.id) return currentProfile?.mistakesBank || [];
    const currentList = Array.isArray(currentProfile.mistakesBank) ? currentProfile.mistakesBank : [];
    const existing = currentList.find(item => item.questionId === question.id);
    const filtered = currentList.filter(item => item.questionId !== question.id);

    const updatedItem = {
      questionId: question.id,
      lessonId,
      type: question.type,
      question: question.question || question.prompt || '',
      count: (existing?.count || 0) + 1,
      lastWrongAt: new Date().toISOString()
    };

    const nextBank = [updatedItem, ...filtered].slice(0, 100);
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
    if (client) {
      const { data, error } = await client
        .from('profiles')
        .select('id, name, avatar, xp, streak, completed_lessons')
        .order('xp', { ascending: false })
        .limit(100);
      if (error) throw new Error("Reytingni yuklashda xatolik: " + error.message);
      return (data || []).map(row => ({
        id: row.id,
        name: row.name || "O'quvchi",
        avatar: row.avatar || '🦊',
        xp: Number(row.xp ?? 0),
        streak: Number(row.streak ?? 1),
        completedCount: Array.isArray(row.completed_lessons) ? row.completed_lessons.length : 0
      }));
    }

    const profiles = readJsonStorage(LOCAL_PROFILES_KEY, {});
    return Object.values(profiles)
      .map(row => ({
        id: row.id,
        name: row.name || "O'quvchi",
        avatar: row.avatar || '🦊',
        xp: Number(row.xp ?? 0),
        streak: Number(row.streak ?? 1),
        completedCount: Array.isArray(row.completed_lessons) ? row.completed_lessons.length : 0
      }))
      .sort((a, b) => b.xp - a.xp);
  }
};
