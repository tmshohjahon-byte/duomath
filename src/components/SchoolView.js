// Maktab rejimi: kunlik baholar, GPA, fan reytingi va uy ishlari.
import { SchoolService } from '../services/schoolService.js';
import { getSubjectLink } from '../data/schoolSubjects.js';

const GRADES = [2, 3, 4, 5];

function gpaTone(gpa) {
  if (!gpa) return 'text-gray-300';
  if (gpa >= 4.5) return 'text-[#46a302]';
  if (gpa >= 3.5) return 'text-[#1899d6]';
  if (gpa >= 2.5) return 'text-amber-600';
  return 'text-[#cc2929]';
}

function gpaText(value) {
  return value > 0 ? value.toFixed(2) : '—';
}

export function SchoolView({ profile, onOpenTopic, onStartLesson }) {
  const [data, setData] = useState(() => SchoolService.loadSchool(profile?.id));
  const [gradeDate, setGradeDate] = useState(SchoolService.todayISO());
  const [gradeSubject, setGradeSubject] = useState(() => {
    const first = profile ? SchoolService.loadSchool(profile.id) : null;
    return first && first.subjects[0] ? first.subjects[0].id : '';
  });
  const [hwSubject, setHwSubject] = useState('');
  const [hwTitle, setHwTitle] = useState('');
  const [hwDue, setHwDue] = useState(SchoolService.todayISO());
  const [newSubject, setNewSubject] = useState('');

  useEffect(() => {
    SchoolService.saveSchool(profile?.id, data);
  }, [data, profile?.id]);

  useEffect(() => {
    if (!gradeSubject && data.subjects[0]) setGradeSubject(data.subjects[0].id);
    if (!hwSubject && data.subjects[0]) setHwSubject(data.subjects[0].id);
  }, [data.subjects, gradeSubject, hwSubject]);

  const update = (next) => setData(next);

  const monthRange = SchoolService.monthRange();
  const quarterRange = SchoolService.quarterRange();
  const monthGpa = SchoolService.gpaForRange(data, monthRange);
  const quarterGpa = SchoolService.gpaForRange(data, quarterRange);
  const stats = SchoolService.subjectStats(data, quarterRange);
  const weakest = stats.length > 0 ? stats[0] : null;
  const strongest = stats.length > 0 ? stats[stats.length - 1] : null;

  const todayGrades = data.grades.filter((g) => g.date === gradeDate);
  const pendingHomework = data.homework.filter((h) => !h.done);
  const doneHomework = data.homework.filter((h) => h.done);
  const subjectName = (id) => (data.subjects.find((s) => s.id === id) || {}).name || 'Fan';

  const saveGrade = (value) => {
    if (!gradeSubject) return;
    update(SchoolService.setGrade(data, { date: gradeDate, subjectId: gradeSubject, grade: value }));
  };

  const submitHomework = () => {
    if (!hwTitle.trim() || !hwSubject) return;
    update(SchoolService.addHomework(data, { subjectId: hwSubject, title: hwTitle, due: hwDue }));
    setHwTitle('');
  };

  const submitSubject = () => {
    if (!newSubject.trim()) return;
    update(SchoolService.addSubject(data, newSubject));
    setNewSubject('');
  };

  const openLesson = (subjectId) => {
    const link = getSubjectLink(subjectName(subjectId));
    if (!link) {
      alert('Bu fan uchun darslik hali qo‘shilmagan. Tez orada qo‘shiladi.');
      return;
    }
    if (!link.hasLessons) {
      alert('Bu fan uchun darslik tez orada qo‘shiladi. Hozir testini yechishingiz mumkin.');
      return;
    }
    onStartLesson(link.topicId);
  };

  const openTest = (subjectId) => {
    const link = getSubjectLink(subjectName(subjectId));
    if (!link) {
      alert('Bu fan uchun test hali qo‘shilmagan. Tez orada qo‘shiladi.');
      return;
    }
    onOpenTopic(link.topicId, 'tests');
  };

  return (
    <div className="space-y-6 pb-16">
      <header className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-black text-gray-800">🏫 Maktab rejimi</h1>
        <p className="text-xs sm:text-sm font-bold text-gray-500">
          Har kuni bahongizni kiriting. GPA va qaysi fan sust yoki kuchli ekanini sayt o‘zi hisoblaydi.
        </p>
      </header>

      {/* GPA kartalari */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-4">
          <p className="text-[10px] font-black uppercase tracking-wider text-gray-400">Bu oy GPA</p>
          <p className={`text-3xl font-black ${gpaTone(monthGpa)}`}>{gpaText(monthGpa)}</p>
          <p className="text-[11px] font-bold text-gray-400">{monthGpa ? '5.00 shkalada' : 'Hali baho yo‘q'}</p>
        </div>
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-4">
          <p className="text-[10px] font-black uppercase tracking-wider text-gray-400">Chorak GPA</p>
          <p className={`text-3xl font-black ${gpaTone(quarterGpa)}`}>{gpaText(quarterGpa)}</p>
          <p className="text-[11px] font-bold text-gray-400">{quarterGpa ? '5.00 shkalada' : 'Hali baho yo‘q'}</p>
        </div>
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-4">
          <p className="text-[10px] font-black uppercase tracking-wider text-gray-400">Baho kiritildi</p>
          <p className="text-3xl font-black text-gray-800">{data.grades.length}</p>
          <p className="text-[11px] font-bold text-gray-400">jami baho</p>
        </div>
      </section>

      {/* Bugungi baholar */}
      <section className="bg-white border-2 border-gray-200 rounded-2xl p-4 space-y-3">
        <h2 className="text-sm font-black text-gray-800">📅 Baho kiritish</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <label className="text-[11px] font-black uppercase tracking-wider text-gray-400">
            Sana
            <input
              type="date"
              value={gradeDate}
              onChange={(e) => setGradeDate(e.target.value)}
              className="mt-1 w-full px-3 py-2 rounded-xl border-2 border-gray-200 font-bold text-sm text-gray-700 bg-white"
            />
          </label>
          <label className="text-[11px] font-black uppercase tracking-wider text-gray-400">
            Fan
            <select
              value={gradeSubject}
              onChange={(e) => setGradeSubject(e.target.value)}
              className="mt-1 w-full px-3 py-2 rounded-xl border-2 border-gray-200 font-bold text-sm text-gray-700 bg-white"
            >
              {data.subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[11px] font-black uppercase tracking-wider text-gray-400">Baho:</span>
          {GRADES.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => saveGrade(value)}
              disabled={!gradeSubject}
              className="w-11 h-11 rounded-xl font-black text-lg text-white bg-[#1cb0f6] shadow-[0_4px_0_#1899d6] active:translate-y-1 active:shadow-none disabled:opacity-40"
            >
              {value}
            </button>
          ))}
        </div>

        {todayGrades.length > 0 && (
          <div className="space-y-1.5">
            <p className="text-[11px] font-black uppercase tracking-wider text-gray-400">
              {gradeDate} kuni kiritilgan baholar
            </p>
            {todayGrades.map((g) => (
              <div
                key={g.id}
                className="flex items-center justify-between gap-2 bg-gray-50 border-2 border-gray-200 rounded-xl px-3 py-2"
              >
                <span className="text-xs font-black text-gray-700">
                  {subjectName(g.subjectId)} — {g.grade}
                </span>
                <button
                  type="button"
                  onClick={() => update(SchoolService.removeGrade(data, g.id))}
                  className="text-xs font-black text-red-500 hover:bg-red-50 px-2 py-1 rounded-lg"
                >
                  ✖
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Fan reytingi */}
      <section className="bg-white border-2 border-gray-200 rounded-2xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-black text-gray-800">📊 Fan reytingi (chorak)</h2>
          {weakest && (
            <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-red-100 text-[#cc2929] border border-red-300">
              ⚠️ Sust: {weakest.name}
            </span>
          )}
          {strongest && weakest && strongest.id !== weakest.id && (
            <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-green-100 text-[#15803d] border border-green-300">
              💪 Kuchli: {strongest.name}
            </span>
          )}
        </div>

        {stats.length === 0 ? (
          <p className="text-xs font-bold text-gray-400">Hali baho yo‘q. Yuqorida birinchi bahoni kiriting.</p>
        ) : (
          <div className="space-y-2">
            {stats.map((row, index) => (
              <div key={row.id} className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-black text-gray-700">
                    {index === 0 ? '⚠️ ' : ''}
                    {row.name}
                  </span>
                  <span className="text-xs font-black text-gray-500">
                    {row.avg.toFixed(2)} • {row.count} ta
                  </span>
                </div>
                <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${row.avg >= 4.5 ? 'bg-[#58cc02]' : row.avg >= 3.5 ? 'bg-[#1cb0f6]' : row.avg >= 2.5 ? 'bg-amber-400' : 'bg-[#ff4b4b]'}`}
                    style={{ width: `${Math.max(4, (row.avg / 5) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Uy ishlari */}
      <section className="bg-white border-2 border-gray-200 rounded-2xl p-4 space-y-3">
        <h2 className="text-sm font-black text-gray-800">📚 Uy ishlari</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <select
            value={hwSubject}
            onChange={(e) => setHwSubject(e.target.value)}
            className="px-3 py-2 rounded-xl border-2 border-gray-200 font-bold text-sm text-gray-700 bg-white"
          >
            {data.subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          <input
            type="text"
            value={hwTitle}
            onChange={(e) => setHwTitle(e.target.value)}
            placeholder="Vazifa: masalan 2-bob, 15-mashq"
            className="px-3 py-2 rounded-xl border-2 border-gray-200 font-bold text-sm text-gray-700 bg-white"
          />
          <div className="flex gap-2">
            <input
              type="date"
              value={hwDue}
              onChange={(e) => setHwDue(e.target.value)}
              className="flex-1 px-3 py-2 rounded-xl border-2 border-gray-200 font-bold text-sm text-gray-700 bg-white"
            />
            <button
              type="button"
              onClick={submitHomework}
              className="px-3 py-2 rounded-xl font-black text-white bg-[#58cc02] shadow-[0_4px_0_#46a302] active:translate-y-1 active:shadow-none"
            >
              ➕
            </button>
          </div>
        </div>

        {pendingHomework.length === 0 && doneHomework.length === 0 && (
          <p className="text-xs font-bold text-gray-400">Hali vazifa yo‘q.</p>
        )}

        <div className="space-y-2">
          {pendingHomework.map((h) => (
            <div key={h.id} className="border-2 border-gray-200 rounded-xl p-3 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-xs font-black text-gray-800">{h.title}</p>
                  <p className="text-[11px] font-bold text-gray-400">
                    {subjectName(h.subjectId)} • muddat: {h.due}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => update(SchoolService.removeHomework(data, h.id))}
                  className="text-xs font-black text-red-500 hover:bg-red-50 px-2 py-1 rounded-lg shrink-0"
                >
                  ✖
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => openLesson(h.subjectId)}
                  className="px-3 py-1.5 rounded-xl font-black text-[11px] text-white bg-[#1cb0f6] shadow-[0_3px_0_#1899d6] active:translate-y-1 active:shadow-none"
                >
                  📖 O‘rganish
                </button>
                <button
                  type="button"
                  onClick={() => openTest(h.subjectId)}
                  className="px-3 py-1.5 rounded-xl font-black text-[11px] text-white bg-[#58cc02] shadow-[0_3px_0_#46a302] active:translate-y-1 active:shadow-none"
                >
                  📝 Test
                </button>
                <button
                  type="button"
                  onClick={() => update(SchoolService.toggleHomework(data, h.id))}
                  className="px-3 py-1.5 rounded-xl font-black text-[11px] text-gray-600 border-2 border-gray-200"
                >
                  ✅ Bajarildi
                </button>
              </div>
            </div>
          ))}
        </div>

        {doneHomework.length > 0 && (
          <div className="space-y-1.5">
            <p className="text-[11px] font-black uppercase tracking-wider text-gray-400">Bajarilgan</p>
            {doneHomework.map((h) => (
              <div
                key={h.id}
                className="flex items-center justify-between gap-2 bg-gray-50 border-2 border-gray-200 rounded-xl px-3 py-2"
              >
                <span className="text-xs font-bold text-gray-400 line-through">{h.title}</span>
                <button
                  type="button"
                  onClick={() => update(SchoolService.toggleHomework(data, h.id))}
                  className="text-[11px] font-black text-[#1899d6]"
                >
                  Qaytarish
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Fanlar boshqaruvi */}
      <section className="bg-white border-2 border-gray-200 rounded-2xl p-4 space-y-3">
        <h2 className="text-sm font-black text-gray-800">🧩 Fanlar</h2>
        <p className="text-[11px] font-bold text-gray-400">
          Fan qo‘shish va o‘chirish. O‘chirilgan fanning eski baholari saqlanadi.
        </p>
        <div className="flex gap-2">
          <input
            type="text"
            value={newSubject}
            onChange={(e) => setNewSubject(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') submitSubject();
            }}
            placeholder="Yangi fan nomi"
            className="flex-1 px-3 py-2 rounded-xl border-2 border-gray-200 font-bold text-sm text-gray-700 bg-white"
          />
          <button
            type="button"
            onClick={submitSubject}
            className="px-3 py-2 rounded-xl font-black text-white bg-[#58cc02] shadow-[0_4px_0_#46a302] active:translate-y-1 active:shadow-none"
          >
            ➕
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {data.subjects.map((s) => (
            <span
              key={s.id}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gray-50 border-2 border-gray-200 text-[11px] font-black text-gray-700"
            >
              {s.name}
              <button
                type="button"
                onClick={() => update(SchoolService.removeSubject(data, s.id))}
                className="text-red-500"
                title="Fan o‘chirish"
              >
                ✖
              </button>
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
