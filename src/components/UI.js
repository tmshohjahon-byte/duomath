const { useState } = React;
import { sound } from '../services/audioService.js';

export function Button3D({
  children,
  onClick,
  variant = 'green',
  disabled = false,
  className = '',
  size = 'md',
  type = 'button'
}) {
  const variantStyles = {
    green: 'bg-[#58cc02] shadow-[0_4px_0_#46a302] hover:bg-[#61e002] text-white',
    blue: 'bg-[#1cb0f6] shadow-[0_4px_0_#1899d6] hover:bg-[#2bd0ff] text-white',
    white: 'bg-white border-2 border-gray-200 shadow-[0_4px_0_#e5e5e5] hover:bg-gray-50 text-gray-700',
    outline: 'bg-white border-2 border-gray-200 shadow-[0_4px_0_#e5e5e5] hover:bg-gray-50 text-gray-600',
    red: 'bg-[#ff4b4b] shadow-[0_4px_0_#ea2b2b] hover:bg-[#ff6161] text-white',
    gray: 'bg-gray-200 shadow-[0_4px_0_#cfcfcf] text-gray-400 cursor-not-allowed'
  };

  const sizeStyles = {
    sm: 'px-4 py-2 text-xs font-black rounded-xl',
    md: 'px-6 py-3.5 text-sm font-black rounded-2xl tracking-wider uppercase',
    lg: 'px-8 py-4 text-base font-black rounded-2xl tracking-wider uppercase w-full'
  };

  const appliedVariant = disabled ? 'gray' : (variantStyles[variant] ? variant : 'green');

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={(e) => {
        if (!disabled && onClick) {
          sound.playPop();
          onClick(e);
        }
      }}
      className={`transition-all duration-75 select-none active:translate-y-1 active:shadow-none ${sizeStyles[size]} ${variantStyles[appliedVariant]} ${className}`}
    >
      {children}
    </button>
  );
}

export function ProgressBar({ percent = 0 }) {
  return (
    <div className="flex-1 bg-gray-200 h-4 rounded-full overflow-hidden p-0.5 shadow-inner">
      <div
        className="bg-[#58cc02] h-full rounded-full transition-all duration-300 relative shadow-sm"
        style={{ width: `${Math.min(100, Math.max(4, percent))}%` }}
      >
        <div className="absolute top-1 left-2 right-2 h-1 bg-white/30 rounded-full"></div>
      </div>
    </div>
  );
}

export function HeartCounter({ hearts = 5, onRefill }) {
  return (
    <div
      onClick={onRefill}
      className={`flex items-center gap-1.5 font-black text-red-500 cursor-pointer px-2 py-1 rounded-xl transition ${
        hearts < 5 ? 'bg-red-50 hover:bg-red-100' : ''
      }`}
      title={hearts < 5 ? "Jon to'ldirish uchun bosing!" : "Jonlar to'liq"}
    >
      <span className="text-2xl">❤️</span>
      <span className="text-base font-extrabold">{hearts}</span>
      {hearts < 5 && (
        <span className="text-xs bg-red-500 text-white px-1.5 py-0.5 rounded-full font-bold ml-1 animate-pulse">
          +
        </span>
      )}
    </div>
  );
}

export function StreakFlame({ streak = 1 }) {
  return (
    <div className="flex items-center gap-1.5 font-black text-orange-500" title="Kunlik streak">
      <span className="text-2xl animate-bounce">🔥</span>
      <span className="text-base font-extrabold">{streak}</span>
    </div>
  );
}

// Classmate auth is handled by AuthScreen.js and BackendService.js.
