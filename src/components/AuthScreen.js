const { useState, useRef } = React;
import { Button3D } from './UI.js';
import { BackendService } from '../services/backendService.js';

const AVATARS = ['🦊', '🦁', '🦉', '🐼', '🐨', '🐯', '🚀', '⭐'];

export function AuthScreen({ onAuthenticated }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [avatar, setAvatar] = useState('🦊');
  const [showPassword, setShowPassword] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');
  const inFlightRef = useRef(false);

  const isCloud = BackendService.isCloudConfigured();

  const switchMode = (nextMode) => {
    if (submitting || inFlightRef.current) return;
    setMode(nextMode);
    setErrorMsg('');
    setInfoMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting || inFlightRef.current) return;

    setErrorMsg('');
    setInfoMsg('');

    const cleanEmail = email.trim();
    if (!cleanEmail || !cleanEmail.includes('@') || !cleanEmail.includes('.')) {
      setErrorMsg("To‘g‘ri Gmail/email manzilini kiriting.");
      return;
    }

    if (mode === 'register') {
      if (name.trim().length < 2) {
        setErrorMsg("Ism kamida 2 ta harfdan iborat bo‘lishi kerak.");
        return;
      }
      if (password.length < 6) {
        setErrorMsg("Parol kamida 6 ta belgidan iborat bo‘lishi kerak.");
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg("Parollar mos kelmadi! Ikkala maydonga bir xil parol kiriting.");
        return;
      }
    } else if (!password) {
      setErrorMsg("Parolni kiriting.");
      return;
    }

    inFlightRef.current = true;
    setSubmitting(true);
    try {
      if (mode === 'register') {
        const res = await BackendService.register({
          name,
          email: cleanEmail,
          password,
          avatar
        });
        if (res.needsEmailConfirmation) {
          setInfoMsg(
            `Ro‘yxatdan o‘tish muvaffaqiyatli! ${res.email} pochtangizdagi tasdiqlash havolasini bosing va tizimga kiring.`
          );
          setMode('login');
          setPassword('');
          setConfirmPassword('');
          return;
        }
        onAuthenticated(res.profile);
      } else {
        const profile = await BackendService.login({ email: cleanEmail, password });
        onAuthenticated(profile);
      }
    } catch (err) {
      setErrorMsg(err?.message || "Tizimga kirishda xatolik yuz berdi.");
    } finally {
      inFlightRef.current = false;
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f0fdf4] via-white to-[#f0f9ff] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl border-2 border-gray-200 shadow-lg p-6 sm:p-8 animate-fade-in">
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-[#58cc02] flex items-center justify-center text-white font-black text-3xl shadow-[0_4px_0_#46a302] mb-3">
            ∑
          </div>
          <h1 className="text-3xl font-black tracking-tight text-gray-800">DuoMath SAT</h1>
          <p className="text-xs font-bold text-gray-400 mt-1">
            Matematika Part 1 • 7 Unit • 45 Dars • Umumiy Reyting
          </p>

          <span
            className={`mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black border ${
              isCloud
                ? 'bg-green-50 text-green-700 border-green-200'
                : 'bg-red-50 text-red-700 border-red-200'
            }`}
          >
            <span>{isCloud ? '☁️' : '⚠️'}</span>
            <span>
              {isCloud ? 'Bulutli baza ulangan (24/7 sinxron)' : 'Supabase ulanmagan (.env tekshiring)'}
            </span>
          </span>
        </div>

        {/* Mode Tabs */}
        <div className="grid grid-cols-2 gap-2 p-1.5 bg-gray-100 rounded-2xl mb-6">
          <button
            type="button"
            disabled={submitting}
            onClick={() => switchMode('login')}
            className={`py-2.5 rounded-xl font-black text-sm transition disabled:opacity-60 ${
              mode === 'login'
                ? 'bg-white text-[#1cb0f6] shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Kirish
          </button>
          <button
            type="button"
            disabled={submitting}
            onClick={() => switchMode('register')}
            className={`py-2.5 rounded-xl font-black text-sm transition disabled:opacity-60 ${
              mode === 'register'
                ? 'bg-white text-[#58cc02] shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Ro‘yxatdan o‘tish
          </button>
        </div>

        {/* Status Messages */}
        {errorMsg && (
          <div className="mb-4 p-3.5 rounded-2xl bg-[#ffdfe0] border-2 border-[#ffb8b8] text-[#cc2929] text-sm font-bold flex items-start gap-2">
            <span>⚠️</span>
            <span>{errorMsg}</span>
          </div>
        )}

        {infoMsg && (
          <div className="mb-4 p-3.5 rounded-2xl bg-[#ddf4ff] border-2 border-[#84d8ff] text-[#1876a8] text-sm font-bold flex items-start gap-2">
            <span>📩</span>
            <span>{infoMsg}</span>
          </div>
        )}

        {/* Auth Form */}
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {mode === 'register' && (
            <>
              <div>
                <label className="block text-xs font-black uppercase text-gray-500 mb-1.5 tracking-wider">
                  Ismingiz
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Masalan: Shohjahon"
                  className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 font-bold text-sm focus:border-[#58cc02] outline-none transition"
                />
              </div>

              <div>
                <label className="block text-xs font-black uppercase text-gray-500 mb-1.5 tracking-wider">
                  Avatar tanlang
                </label>
                <div className="grid grid-cols-8 gap-1.5">
                  {AVATARS.map((av) => (
                    <button
                      type="button"
                      key={av}
                      onClick={() => setAvatar(av)}
                      className={`text-xl py-1.5 rounded-xl border-2 transition ${
                        avatar === av
                          ? 'border-[#ffc800] bg-amber-50 scale-105'
                          : 'border-gray-100 hover:bg-gray-50'
                      }`}
                    >
                      {av}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-black uppercase text-gray-500 mb-1.5 tracking-wider">
              Gmail manzil
            </label>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@gmail.com"
              className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 font-bold text-sm focus:border-[#1cb0f6] outline-none transition"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-black uppercase text-gray-500 tracking-wider">
                Parol
              </label>
              <button
                type="button"
                onClick={() => setShowPassword(s => !s)}
                className="text-xs font-black text-[#1cb0f6] hover:underline"
              >
                {showPassword ? "Yashirish" : "Ko‘rsatish"}
              </button>
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              required
              autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Kamida 6 ta belgi"
              className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 font-bold text-sm focus:border-[#1cb0f6] outline-none transition"
            />
          </div>

          {mode === 'register' && (
            <div>
              <label className="block text-xs font-black uppercase text-gray-500 mb-1.5 tracking-wider">
                Parolni qayta kiriting
              </label>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Parolni takrorlang"
                className={`w-full px-4 py-3 rounded-2xl border-2 font-bold text-sm outline-none transition ${
                  confirmPassword && confirmPassword !== password
                    ? 'border-[#ff4b4b] bg-red-50/40'
                    : 'border-gray-200 focus:border-[#58cc02]'
                }`}
              />
            </div>
          )}

          <div className="pt-2">
            <Button3D
              type="submit"
              variant={mode === 'register' ? 'green' : 'blue'}
              size="lg"
              disabled={submitting}
            >
              {submitting
                ? 'Yuklanmoqda...'
                : mode === 'register'
                ? 'Akkaunt yaratish va boshlash'
                : 'Tizimga kirish'}
            </Button3D>
          </div>
        </form>
      </div>
    </div>
  );
}
