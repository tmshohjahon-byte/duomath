const { useState } = React;
import { DEFAULT_AVATARS, TROPHY_TIERS, TROPHIES_CATALOG, getCurrentTrophyForGems, getNextTrophyForGems, getUnlockedTrophiesCount } from '../data/trophyCatalog.js';
import { TrophyArt, TrophyBadgePill } from './TrophyBadge.js';
import { sound } from '../services/audioService.js';

export function TrophiesView({ profile, onChangeAvatar }) {
  const [tierFilter, setTierFilter] = useState('ALL');
  const [savingAvatar, setSavingAvatar] = useState(null);
  const [avatarMsg, setAvatarMsg] = useState('');

  const gems = Number(profile?.gems ?? 0);
  const currentTrophy = getCurrentTrophyForGems(gems);
  const nextTrophy = getNextTrophyForGems(gems);
  const unlockedCount = getUnlockedTrophiesCount(gems);

  const prevThreshold = currentTrophy ? currentTrophy.requiredGems : 0;
  const progressPct = nextTrophy
    ? Math.min(100, Math.max(4, Math.round(((gems - prevThreshold) / Math.max(1, nextTrophy.requiredGems - prevThreshold)) * 100)))
    : 100;

  const tierTabs = [
    { key: 'ALL', label: `Barchasi (${TROPHIES_CATALOG.length})` },
    { key: 'mis', label: 'Mis' },
    { key: 'bronza', label: 'Bronza' },
    { key: 'kumush', label: 'Kumush' },
    { key: 'oltin', label: 'Oltin' },
    { key: 'yoqut', label: 'Yoqut' },
    { key: 'zumrad', label: 'Zumrad' },
    { key: 'olmos_afsona', label: 'Olmos & Afsona' }
  ];

  const filteredTrophies = TROPHIES_CATALOG.filter(t => {
    if (tierFilter === 'ALL') return true;
    if (tierFilter === 'olmos_afsona') {
      return ['feruza', 'olmos', 'afsona'].includes(t.tierKey);
    }
    return t.tierKey === tierFilter;
  });

  const handleAvatarPick = async (av) => {
    if (!onChangeAvatar || savingAvatar || profile?.avatar === av) return;
    setSavingAvatar(av);
    setAvatarMsg('');
    try {
      await onChangeAvatar(av);
      sound.playPop();
      setAvatarMsg(`✨ Avatar ${av} ga o‘zgartirildi!`);
    } catch (err) {
      setAvatarMsg(err?.message || 'Avatarni o‘zgartirib bo‘lmadi.');
    } finally {
      setSavingAvatar(null);
    }
  };

  return (
    <div className="space-y-6 pb-16 max-w-4xl mx-auto">
      {/* Top Automatic Progression Banner */}
      <div className="bg-gradient-to-br from-[#fffbeb] via-white to-[#eef9ff] border-2 border-[#fde68a] rounded-3xl p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-16 h-16 rounded-2xl bg-white border-2 border-amber-300 flex items-center justify-center shrink-0 shadow-sm">
              {currentTrophy ? (
                <TrophyArt tierKey={currentTrophy.tierKey} shape={currentTrophy.shape} size="md" />
              ) : (
                <span className="text-3xl">{profile?.avatar || '🦊'}</span>
              )}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-2xl sm:text-3xl font-black text-gray-800">Kuboklar Yo‘li</h2>
                {currentTrophy && <TrophyBadgePill gems={gems} />}
              </div>
              <p className="text-xs sm:text-sm font-bold text-gray-600 mt-1">
                {currentTrophy
                  ? `Sizning joriy unvoningiz: ${currentTrophy.name} (${unlockedCount} / ${TROPHIES_CATALOG.length} pog‘ona)`
                  : `Hozircha 0 / ${TROPHIES_CATALOG.length} pog‘ona — 60 💎 ga yetishingiz bilan Oddiy Mis kubogi avtomatik beriladi!`}
              </p>
              <p className="text-[11px] font-bold text-gray-400 mt-0.5">
                Olmoslaringiz sarflanmaydi: har bir belgilangan miqdorga yetganingizda kubogingiz avtomatik 1 pog‘ona ko‘tariladi!
              </p>
            </div>
          </div>

          <div className="bg-white border-2 border-[#7dd3fc] rounded-2xl px-4 py-2.5 flex items-center gap-2.5 shadow-sm">
            <span className="text-2xl">💎</span>
            <div>
              <span className="block text-[10px] font-black uppercase text-gray-400 tracking-wider">Yig‘ilgan Olmos</span>
              <span className="text-xl font-black text-[#1cb0f6]">{gems.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Next Auto-Level-Up Progress Bar */}
        {nextTrophy ? (
          <div className="bg-white/95 rounded-2xl p-3.5 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <TrophyArt tierKey={nextTrophy.tierKey} shape={nextTrophy.shape} size="sm" locked />
              <div className="min-w-0">
                <p className="text-xs font-black text-gray-800 truncate">
                  Keyingi pog‘ona ({nextTrophy.rankIndex}/25): {nextTrophy.name} — {nextTrophy.requiredGems.toLocaleString()} 💎
                </p>
                <p className="text-[11px] font-bold text-amber-700">
                  Yana {(nextTrophy.requiredGems - gems).toLocaleString()} 💎 yig‘sangiz avtomatik ko‘tarilasiz!
                </p>
              </div>
            </div>
            <div className="w-full sm:w-52 bg-gray-200 h-3.5 rounded-full overflow-hidden shrink-0">
              <div
                className="bg-gradient-to-r from-[#58cc02] to-[#1cb0f6] h-full rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        ) : (
          <div className="bg-amber-50 rounded-2xl p-3 border border-amber-300 text-xs font-black text-amber-800 text-center">
            👑 Qoyil! Siz barcha {TROPHIES_CATALOG.length} ta oliy kubok pog‘onasining eng cho‘qqisiga chiqdingiz!
          </div>
        )}
      </div>

      {/* Free Avatar Switcher */}
      <div className="bg-white rounded-3xl border-2 border-gray-200 p-4 sm:p-5 space-y-3 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-black uppercase tracking-wider text-gray-500">
            🎭 Profil Avataringiz (Bepul almashtiring)
          </h3>
          {avatarMsg && <span className="text-xs font-black text-[#58cc02]">{avatarMsg}</span>}
        </div>
        <div className="flex flex-wrap gap-2">
          {DEFAULT_AVATARS.map(av => {
            const isActive = profile?.avatar === av;
            return (
              <button
                key={av}
                type="button"
                disabled={isActive || Boolean(savingAvatar)}
                onClick={() => handleAvatarPick(av)}
                className={`w-11 h-11 rounded-2xl text-2xl border-2 transition flex items-center justify-center ${
                  isActive
                    ? 'border-[#58cc02] bg-[#f0fdf4] scale-105 shadow-xs'
                    : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                {av}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tier Filter Pills */}
      <div className="flex gap-2 flex-wrap">
        {tierTabs.map(tab => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setTierFilter(tab.key)}
            className={`px-3 py-1.5 rounded-xl text-xs font-black border-2 transition ${
              tierFilter === tab.key
                ? 'bg-[#fffbeb] border-[#ffc800] text-amber-700'
                : 'bg-white border-gray-200 text-gray-500 hover:bg-gray-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 25 Trophy Progression Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTrophies.map((trophy) => {
          const tier = TROPHY_TIERS[trophy.tierKey] || TROPHY_TIERS.mis;
          const isUnlocked = gems >= trophy.requiredGems;
          const isCurrent = currentTrophy?.id === trophy.id;
          const pct = Math.min(100, Math.round((gems / trophy.requiredGems) * 100));

          return (
            <div
              key={trophy.id}
              className={`rounded-3xl border-2 p-4 flex flex-col justify-between gap-3 transition shadow-sm bg-gradient-to-b ${
                isCurrent
                  ? `${tier.glow} border-[#58cc02] ring-2 ring-[#b8f28b]`
                  : isUnlocked
                  ? `${tier.glow} ${tier.cardAccent}`
                  : 'from-white to-gray-50/80 border-gray-200'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full border ${tier.badgeBg}`}>
                    {trophy.rankIndex}-pog‘ona • {tier.label}
                  </span>
                  {isCurrent ? (
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-[#58cc02] text-white">
                      👑 Joriy daraja
                    </span>
                  ) : isUnlocked ? (
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-green-600 text-white">
                      ✓ Ochilgan
                    </span>
                  ) : (
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">
                      🔒 Qulfda
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 rounded-2xl bg-white border-2 border-gray-100 flex items-center justify-center shrink-0 shadow-inner">
                    <TrophyArt
                      tierKey={trophy.tierKey}
                      shape={trophy.shape}
                      size="md"
                      locked={!isUnlocked}
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-black text-base text-gray-800 leading-snug">
                      {trophy.name}
                    </h3>
                    <p className="text-xs font-bold text-gray-500 mt-1 leading-snug">
                      {trophy.desc}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5 pt-1">
                <div className="flex items-center justify-between text-xs font-black">
                  <span className={isUnlocked ? 'text-[#15803d]' : 'text-[#1cb0f6]'}>
                    💎 {trophy.requiredGems.toLocaleString()} olmosda ochiladi
                  </span>
                  <span className="text-gray-400">{pct}%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      isUnlocked ? 'bg-[#58cc02]' : 'bg-[#1cb0f6]'
                    }`}
                    style={{ width: `${Math.max(4, pct)}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
