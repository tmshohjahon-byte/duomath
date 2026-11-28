import { TROPHY_TIERS, findTrophyById, getCurrentTrophyForGems } from '../data/trophyCatalog.js';

// Crisp metallic SVG trophies per material tier & shape (Mis -> Afsona)
export function TrophyArt({ tierKey = 'mis', shape = 'cup', size = 'md', locked = false }) {
  const tier = TROPHY_TIERS[tierKey] || TROPHY_TIERS.mis;
  const dims = size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-20 h-20' : 'w-14 h-14';
  const fillMain = locked ? '#d1d5db' : tier.primary;
  const fillDark = locked ? '#9ca3af' : tier.secondary;
  const fillLight = locked ? '#f3f4f6' : tier.highlight;

  return (
    <svg viewBox="0 0 64 64" className={`${dims} shrink-0 drop-shadow-sm`} aria-hidden="true">
      {!locked && (tierKey === 'olmos' || tierKey === 'afsona' || tierKey === 'oltin' || tierKey === 'kumush') && (
        <g fill={fillLight} opacity="0.9">
          <circle cx="11" cy="14" r="2.2" />
          <circle cx="53" cy="16" r="2" />
          <circle cx="51" cy="42" r="1.5" />
        </g>
      )}

      {shape === 'cup' && (
        <g>
          <path d="M16 14 H10 C8 14 7 25 14 29 L18 30" fill="none" stroke={fillDark} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M48 14 H54 C56 14 57 25 50 29 L46 30" fill="none" stroke={fillDark} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M16 10 H48 L44 33 C42 40 37 43 32 43 C27 43 22 40 20 33 Z" fill={fillMain} stroke={fillDark} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M21 14 H29 L27 34 C24 33 22 30 21 24 Z" fill={fillLight} opacity="0.55" />
          <rect x="28" y="43" width="8" height="8" rx="1.5" fill={fillDark} />
          <rect x="20" y="51" width="24" height="6" rx="2.5" fill={fillMain} stroke={fillDark} strokeWidth="2" />
          <polygon points="32,17 34.4,22 39.8,22.7 35.8,26.5 36.8,31.8 32,29.2 27.2,31.8 28.2,26.5 24.2,22.7 29.6,22" fill={fillLight} />
        </g>
      )}

      {shape === 'chalice' && (
        <g>
          <path d="M18 11 H46 C46 27 40 37 32 39 C24 37 18 27 18 11 Z" fill={fillMain} stroke={fillDark} strokeWidth="2.5" />
          <ellipse cx="32" cy="11" rx="14" ry="3.5" fill={fillLight} stroke={fillDark} strokeWidth="2" />
          <path d="M22 17 C23 26 26 32 29 35" fill="none" stroke={fillLight} strokeWidth="3" strokeLinecap="round" opacity="0.7" />
          <path d="M29 39 H35 L36 50 H28 Z" fill={fillDark} />
          <ellipse cx="32" cy="52" rx="12" ry="4" fill={fillMain} stroke={fillDark} strokeWidth="2.2" />
          <circle cx="32" cy="24" r="5" fill={fillLight} opacity="0.85" />
        </g>
      )}

      {shape === 'shield' && (
        <g>
          <path d="M32 7 L51 14 V31 C51 43 42 52 32 57 C22 52 13 43 13 31 V14 Z" fill={fillMain} stroke={fillDark} strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M32 12 L46 17 V31 C46 40 39 47 32 51 Z" fill={fillLight} opacity="0.28" />
          <polygon points="32,20 35,27 42,27.8 37,32.5 38.2,39.5 32,36 25.8,39.5 27,32.5 22,27.8 29,27" fill={fillLight} stroke={fillDark} strokeWidth="1.2" />
        </g>
      )}

      {shape === 'star' && (
        <g>
          <circle cx="32" cy="30" r="21" fill={fillMain} stroke={fillDark} strokeWidth="2.8" />
          <circle cx="32" cy="30" r="16.5" fill={fillLight} opacity="0.25" />
          <polygon points="32,14 36.6,23.6 47,25 39.4,32.3 41.3,42.6 32,37.7 22.7,42.6 24.6,32.3 17,25 27.4,23.6" fill={fillLight} stroke={fillDark} strokeWidth="1.5" strokeLinejoin="round" />
          <rect x="23" y="51" width="18" height="6" rx="2.5" fill={fillDark} />
        </g>
      )}

      {shape === 'crown' && (
        <g>
          <path d="M11 42 L15 19 L25 30 L32 14 L39 30 L49 19 L53 42 Z" fill={fillMain} stroke={fillDark} strokeWidth="2.6" strokeLinejoin="round" />
          <rect x="12" y="42" width="40" height="9" rx="3" fill={fillDark} />
          <circle cx="15" cy="17" r="3" fill={fillLight} stroke={fillDark} strokeWidth="1.5" />
          <circle cx="32" cy="12" r="3.6" fill={fillLight} stroke={fillDark} strokeWidth="1.5" />
          <circle cx="49" cy="17" r="3" fill={fillLight} stroke={fillDark} strokeWidth="1.5" />
          <circle cx="32" cy="34" r="3.5" fill={fillLight} />
        </g>
      )}

      {shape === 'diamond' && (
        <g>
          <polygon points="21,12 43,12 54,26 32,54 10,26" fill={fillMain} stroke={fillDark} strokeWidth="2.6" strokeLinejoin="round" />
          <polygon points="21,12 43,12 38,26 26,26" fill={fillLight} opacity="0.7" />
          <polygon points="26,26 38,26 32,54" fill={fillLight} opacity="0.35" />
          <line x1="10" y1="26" x2="54" y2="26" stroke={fillDark} strokeWidth="1.8" />
        </g>
      )}
    </svg>
  );
}

// Compact badge resolved automatically from trophyId OR gems threshold
export function TrophyBadgePill({ trophyId = null, gems = 0, compact = false }) {
  const trophy = findTrophyById(trophyId) || getCurrentTrophyForGems(gems);
  if (!trophy) return null;
  const tier = TROPHY_TIERS[trophy.tierKey] || TROPHY_TIERS.mis;

  return (
    <span
      title={`${trophy.name} (${trophy.requiredGems.toLocaleString()} 💎)`}
      className={`inline-flex items-center gap-1 rounded-full border font-black whitespace-nowrap ${tier.badgeBg} ${
        compact ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-0.5 text-[11px]'
      }`}
    >
      <span>{trophy.emoji}</span>
      <span className="truncate max-w-[140px]">{trophy.name}</span>
    </span>
  );
}
