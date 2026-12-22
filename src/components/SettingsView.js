// Sozlamalar: til, ko'rinish (yorug'/tungi), ovoz, akkaunt, maktab rejimi.
const SETTINGS_AVATARS = ['🦊', '🐼', '🦁', '🐯', '🐨', '🐸', '🦉', '🐺', '🐙', '🦄'];

function SettingRow({ title, note, children }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-b-2 border-gray-100 last:border-0">
      <div className="min-w-0">
        <p className="text-xs sm:text-sm font-black text-gray-800">{title}</p>
        {note && <p className="text-[11px] font-bold text-gray-400">{note}</p>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

function Choice({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3 py-1.5 rounded-xl font-black text-[11px] border-2 transition ${
        active
          ? 'bg-[#1cb0f6] text-white border-[#1cb0f6]'
          : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
      }`}
    >
      {children}
    </button>
  );
}

export function SettingsView({
  profile,
  testLang,
  onChangeTestLang,
  vocabLang,
  onChangeVocabLang,
  theme,
  onChangeTheme,
  soundOn,
  onToggleSound,
  onOpenSchool,
  onLogout,
  onUpdateProfile
}) {
  const [name, setName] = useState(profile?.name || '');

  useEffect(() => {
    setName(profile?.name || '');
  }, [profile?.name]);

  const saveName = () => {
    const clean = name.trim();
    if (!clean || clean === profile?.name) return;
    onUpdateProfile({ name: clean });
  };

  return (
    <div className="space-y-6 pb-16 max-w-3xl">
      <header className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-black text-gray-800">⚙️ Settings</h1>
        <p className="text-xs sm:text-sm font-bold text-gray-500">Language, appearance, sound and account are here.</p>
      </header>

      <section className="bg-white border-2 border-gray-200 rounded-2xl px-4 py-1">
        <SettingRow title="Question language" note="Language of tests and assignments in class (EN / UZ)">
          <div className="flex gap-1.5">
            <Choice active={vocabLang !== 'uz'} onClick={() => onChangeVocabLang('en')}>
              🇬🇧 EN
            </Choice>
            <Choice active={vocabLang === 'uz'} onClick={() => onChangeVocabLang('uz')}>
              🇺🇿 UZ
            </Choice>
          </div>
        </SettingRow>

        <SettingRow title="Test window language" note="Language of test questions and buttons">
          <div className="flex gap-1.5">
            <Choice active={testLang === 'en'} onClick={() => onChangeTestLang('en')}>
              ENG
            </Choice>
            <Choice active={testLang === 'uz'} onClick={() => onChangeTestLang('uz')}>
              UZB
            </Choice>
          </div>
        </SettingRow>

        <SettingRow title="Appearance" note="Light or night mode">
          <div className="flex gap-1.5">
            <Choice active={theme !== 'dark'} onClick={() => onChangeTheme('light')}>
              ☀️ Light
            </Choice>
            <Choice active={theme === 'dark'} onClick={() => onChangeTheme('dark')}>
              🌙 Night
            </Choice>
          </div>
        </SettingRow>

        <SettingRow title="Sound" note="Correct and incorrect response sounds">
          <Choice active={!!soundOn} onClick={onToggleSound}>
            {soundOn ? "🔊 On" : "🔇 Off"}
          </Choice>
        </SettingRow>
      </section>

      <section className="bg-white border-2 border-gray-200 rounded-2xl p-4 space-y-3">
        <h2 className="text-sm font-black text-gray-800">🏫 School mode</h2>
        <p className="text-[11px] font-bold text-gray-400">
          Daily grades, GPA, subject rating and homework are in this mode.
        </p>
        <button
          type="button"
          onClick={onOpenSchool}
          className="px-4 py-2.5 rounded-xl font-black text-[11px] uppercase tracking-wider text-white bg-[#2563eb] shadow-[0_4px_0_#1d4ed8] active:translate-y-1 active:shadow-none"
        >
          🏫 Open school mode
        </button>
      </section>

      <section className="bg-white border-2 border-gray-200 rounded-2xl p-4 space-y-3">
        <h2 className="text-sm font-black text-gray-800">👤 Account</h2>
        <div className="space-y-2">
          <label className="block text-[11px] font-black uppercase tracking-wider text-gray-400">
            Ism
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={saveName}
              className="mt-1 w-full px-3 py-2 rounded-xl border-2 border-gray-200 font-bold text-sm text-gray-700 bg-white"
            />
          </label>
          <div>
            <p className="text-[11px] font-black uppercase tracking-wider text-gray-400 mb-1">Avatar</p>
            <div className="flex flex-wrap gap-1.5">
              {SETTINGS_AVATARS.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => onUpdateProfile({ avatar: emoji })}
                  className={`w-10 h-10 rounded-xl text-xl border-2 transition ${
                    profile?.avatar === emoji
                      ? 'border-[#2563eb] bg-[#eff6ff]'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
          {profile?.email && (
            <p className="text-[11px] font-bold text-gray-400">Email: {profile.email}</p>
          )}
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="w-full px-4 py-2.5 rounded-xl font-black text-[11px] uppercase tracking-wider text-red-500 border-2 border-red-200 hover:bg-red-50"
        >
          🚪 Sign out of the account
        </button>
      </section>
    </div>
  );
}
