const { useState, useRef } = React;
import { Button3D } from './UI.js';
import { BackendService } from '../services/backendService.js';

const AVATARS = ['🦊', '🦁', '🦉', '🐼', '🐨', '🐯', '🚀', '⭐'];

const FEATURES = [
  { icon: '🗺️', title: '45 dars va xarita', text: 'Har dars 7 savol, tushuntirish va nazariya bilan.' },
  { icon: '🏫', title: 'Maktab rejimi', text: 'Kunlik baho, GPA va fan reytingi bir joyda.' },
  { icon: '📅', title: 'Chorak test', text: 'Unit 1–6 misollaridan 50 savollik aralash sinov.' }
];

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

  const handleGuest = () => {
    if (submitting || inFlightRef.current) return;
    const guest = BackendService.createGuestProfile({ name, avatar });
    onAuthenticated(guest);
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
            `Ro‘yxatdan o‘tish muvaffaqiyatli! ${res.email} pochtangizdagi tasdiqlash havolasini bosing yoki quyida «Mehmon sifatida kirish»ni tanlang.`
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

  const inputClass =
    'w-full px-4 py-3 rounded-2xl border-2 border-gray-200 bg-white font-bold text-sm text-gray-800 placeholder:text-gray-400 focus:border-[#1cb0f6] focus:ring-4 focus:ring-sky-100 outline-none transition';

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#eff6ff] via-white to-[#e8f6ff] flex items-center justify-center p-4 py-8">
      <div className="w-full max-w-5xl grid lg:grid-cols-[1.05fr_1fr] gap-6 lg:gap-10 items-center animate-fade-in">
        {/* Brend paneli */}
        <div className="hidden lg:block">
          <div className="inline-flex items-center gap-3 mb-5">
            <div className="w-14 h-14 rounded-2xl bg-[#2563eb] flex items-center justify-center text-white font-black text-3xl shadow-[0_4px_0_#1d4ed8]">
              ∑
            </div>
            <div>
              <h1 className="text-3xl font-black tracking-tight text-gray-900 leading-none">DuoMath</h1>
              <p className="text-[11px] font-black uppercase tracking-[0.18em] text-[#2563eb] mt-1">
                O‘yin kabi o‘qish
              </p>
            </div>
          </div>

          <h2 className="text-4xl font-black leading-tight text-gray-900">
            Matematikani <span className="text-[#1cb0f6]">kundalik</span> odatga aylantiring.
          </h2>
          <p className="mt-3 text-sm font-bold text-gray-500 max-w-md">
            Darslar, testlar, chorak imtihon va maktab baholari — bitta ilovada. Har to‘g‘ri javob uchun XP va olmos oling.
          </p>

          <div className="mt-7 space-y-3">
            {FEATURES.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-3 bg-white/80 backdrop-blur border-2 border-white shadow-[0_6px_24px_-12px_rgba(15,23,42,0.35)] rounded-2xl px-4 py-3"
              >
                <span className="text-2xl leading-none">{item.icon}</span>
                <div>
                  <p className="text-sm font-black text-gray-800">{item.title}</p>
                  <p className="text-xs font-bold text-gray-500 mt-0.5">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Kirish kartasi */}
        <div className="w-full max-w-md mx-auto bg-white rounded-[28px] border-2 border-gray-100 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.28)] p-6 sm:p-7">
          <div className="flex flex-col items-center text-center mb-5 lg:hidden">
            <div className="w-14 h-14 rounded-2xl bg-[#2563eb] flex items-center justify-center text-white font-black text-3xl shadow-[0_4px_0_#1d4ed8] mb-3">
              ∑
            </div>
            <h1 className="text-2xl font-black tracking-tight text-gray-900">DuoMath</h1>
            <p className="text-xs font-bold text-gray-400 mt-1">Matematika • Testlar • Maktab baholari</p>
          </div>

          <div className="hidden lg:block mb-5">
            <h3 className="text-xl font-black text-gray-900">Xush kelibsiz!</h3>
            <p className="text-xs font-bold text-gray-400 mt-1">Davom etish uchun kiring yoki akkaunt yarating.</p>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black border mb-5 ${
              isCloud
                ? 'bg-blue-50 text-blue-700 border-blue-200'
                : 'bg-amber-50 text-amber-700 border-amber-200'
            }`}
          >
            <span>{isCloud ? '☁️' : '📴'}</span>
            <span>{isCloud ? 'Bulutli baza ulangan' : 'Bulut yo‘q — mehmon rejimi ishlaydi'}</span>
          </span>

          {/* Rejim tugmalari */}
          <div className="grid grid-cols-2 gap-1.5 p-1.5 bg-gray-100 rounded-2xl mb-5">
            <button
              type="button"
              disabled={submitting}
              onClick={() => switchMode('login')}
              className={`py-2.5 rounded-xl font-black text-sm transition disabled:opacity-60 ${
                mode === 'login' ? 'bg-white text-[#1cb0f6] shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Kirish
            </button>
            <button
              type="button"
              disabled={submitting}
              onClick={() => switchMode('register')}
              className={`py-2.5 rounded-xl font-black text-sm transition disabled:opacity-60 ${
                mode === 'register' ? 'bg-white text-[#2563eb] shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Ro‘yxatdan o‘tish
            </button>
          </div>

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

          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            {mode === 'register' && (
              <>
                <div>
                  <label className="block text-[11px] font-black uppercase text-gray-500 mb-1.5 tracking-wider">
                    Ismingiz
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Masalan: Shohjahon"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-black uppercase text-gray-500 mb-1.5 tracking-wider">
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
              <label className="block text-[11px] font-black uppercase text-gray-500 mb-1.5 tracking-wider">
                Gmail manzil
              </label>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@gmail.com"
                className={inputClass}
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-[11px] font-black uppercase text-gray-500 tracking-wider">Parol</label>
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="text-[11px] font-black text-[#1cb0f6] hover:underline"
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
                className={inputClass}
              />
            </div>

            {mode === 'register' && (
              <div>
                <label className="block text-[11px] font-black uppercase text-gray-500 mb-1.5 tracking-wider">
                  Parolni qayta kiriting
                </label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Parolni takrorlang"
                  className={`${inputClass} ${
                    confirmPassword && confirmPassword !== password
                      ? 'border-[#ff4b4b] bg-red-50/40'
                      : 'focus:border-[#2563eb]'
                  }`}
                />
              </div>
            )}

            <div className="pt-1">
              <Button3D
                type="submit"
                variant={mode === 'register' ? 'green' : 'blue'}
                size="lg"
                className="w-full"
                disabled={submitting}
              >
                {submitting
                  ? 'Yuklanmoqda...'
                  : mode === 'register'
                  ? 'Akkaunt yaratish'
                  : 'Tizimga kirish'}
              </Button3D>
            </div>
          </form>

          {/* Mehmon rejimi: akkaunt shart emas */}
          <div className="mt-5 pt-5 border-t-2 border-dashed border-gray-200">
            <Button3D variant="white" size="lg" onClick={handleGuest} className="w-full" disabled={submitting}>
              🚀 Mehmon sifatida kirish
            </Button3D>
            <p className="text-[11px] font-bold text-gray-400 text-center mt-2.5 leading-relaxed">
              Parol kerak emas. Natijalar shu brauzerda saqlanadi.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
