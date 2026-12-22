const { useState, useEffect } = React;
import { Button3D } from './UI.js';
import { sound } from '../services/audioService.js';

export function RewardClaimModal({ rewards = [], onAcknowledge }) {
  const [claiming, setClaiming] = useState(false);

  useEffect(() => {
    if (Array.isArray(rewards) && rewards.length > 0) {
      sound.playFanfare();
      if (typeof window !== 'undefined' && window.confetti) {
        window.confetti({ particleCount: 140, spread: 85, origin: { y: 0.55 } });
      }
    }
  }, [rewards?.length]);

  if (!Array.isArray(rewards) || rewards.length === 0) return null;

  const totalGems = rewards.reduce((acc, r) => acc + Number(r.gems || 0), 0);
  const totalHearts = rewards.reduce((acc, r) => acc + Number(r.hearts || 0), 0);

  const handleClose = async () => {
    if (claiming) return;
    setClaiming(true);
    try {
      await onAcknowledge?.();
    } finally {
      setClaiming(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="w-full max-w-md bg-white rounded-3xl border-4 border-[#ffc800] p-6 sm:p-7 text-center shadow-2xl space-y-5">
        <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-[#ffd43b] to-[#f59f00] text-white text-5xl flex items-center justify-center shadow-[0_6px_0_#d97706]">
          🏆
        </div>

        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-800 font-black text-xs uppercase tracking-wider mb-2">
            Congratulations, Champion!
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-800">
            The prize of the competition has arrived!
          </h2>
          <p className="text-xs sm:text-sm font-bold text-gray-500 mt-1">
            The following rewards have been successfully added to your account:
          </p>
        </div>

        <div className="space-y-2.5 text-left">
          {rewards.map((r, idx) => {
            const isMonthly = r.periodType === 'monthly';
            const medal =
              r.rank === 1 ? '🥇' : r.rank === 2 ? '🥈' : r.rank === 3 ? '🥉' : '🏅';
            return (
              <div
                key={r.id || idx}
                className={`p-3.5 rounded-2xl border-2 flex items-center justify-between gap-3 ${
                  isMonthly ? 'bg-amber-50 border-amber-300' : 'bg-sky-50 border-sky-200'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-2xl shrink-0">{medal}</span>
                  <div className="min-w-0">
                    <p className="font-black text-sm text-gray-800 truncate">
                      {isMonthly ? "👑 Monthly Competition" : "⚡ Weekly League"} • {r.rank}-place
                    </p>
                    <p className="text-[11px] font-bold text-gray-500">
                      Period: {r.periodKey} • {r.scoreXp || 0} with XP
                    </p>
                  </div>
                </div>
                <div className="text-right shrink-0 font-black text-base">
                  {Number(r.gems || 0) > 0 && (
                    <span className="text-[#1cb0f6] block">+{r.gems} 💎</span>
                  )}
                  {Number(r.hearts || 0) > 0 && (
                    <span className="text-[#ff4b4b] block">+{r.hearts} ❤️</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-gray-50 rounded-2xl p-3 border border-gray-200 text-xs font-black text-gray-600">
          Total added:{' '}
          {totalGems > 0 && <span className="text-[#1cb0f6]">+{totalGems} 💎 Diamond</span>}
          {totalGems > 0 && totalHearts > 0 && ' va '}
          {totalHearts > 0 && <span className="text-[#ff4b4b]">+{totalHearts} ❤️ Heart</span>}
          {" — Your diamonds automatically raise your trophy level!"}
        </div>

        <Button3D variant="green" size="lg" disabled={claiming} onClick={handleClose}>
          {claiming ? "Confirming..." : "🎉 Awesome! I accepted"}
        </Button3D>
      </div>
    </div>
  );
}
