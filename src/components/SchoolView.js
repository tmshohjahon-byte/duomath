// Maktab rejimi: kunlik baholar, GPA, fan reytingi va uy ishlari.
import { SchoolService } from '../services/schoolService.js';
import { getSubjectLink } from '../data/schoolSubjects.js';

const GRADES = [2, 3, 4, 5];

function gpaTone(gpa) {
  if (!gpa) return 'text-gray-300';
  if (gpa >= 4.5) return 'text-[#1d4ed8]';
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
      alert("No textbook has been added for this subject yet. Will be added soon.");
      return;
    }
    if (!link.hasLessons) {
      alert("A textbook for this subject will be added soon. You can solve the test now.");
      return;
    }
    onStartLesson(link.topicId);
  };

  const openTest = (subjectId) => {
    const link = getSubjectLink(subjectName(subjectId));
    if (!link) {
      alert("Test for this subject has not been added yet. Will be added soon.");
      return;
    }
    onOpenTopic(link.topicId, 'tests');
  };

  return (
    <div className="space-y-6 pb-16">
      <header className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-black text-gray-800">🏫 School mode</h1>
        <p className="text-xs sm:text-sm font-bold text-gray-500">
          Enter your grade each day. The site calculates GPA and which subject is weak or strong.
        </p>
      </header>

      {/* GPA kartalari */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-4">
          <p className="text-[10px] font-black uppercase tracking-wider text-gray-400">GPA this month</p>
          <p className={`text-3xl font-black ${gpaTone(monthGpa)}`}>{gpaText(monthGpa)}</p>
          <p className="text-[11px] font-bold text-gray-400">{monthGpa ? "5.00 on a scale" : "No rating yet"}</p>
        </div>
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-4">
          <p className="text-[10px] font-black uppercase tracking-wider text-gray-400">Quarterly GPA</p>
          <p className={`text-3xl font-black ${gpaTone(quarterGpa)}`}>{gpaText(quarterGpa)}</p>
          <p className="text-[11px] font-bold text-gray-400">{quarterGpa ? "5.00 on a scale" : "No rating yet"}</p>
        </div>
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-4">
          <p className="text-[10px] font-black uppercase tracking-wider text-gray-400">A rating has been entered</p>
          <p className="text-3xl font-black text-gray-800">{data.grades.length}</p>
          <p className="text-[11px] font-bold text-gray-400">total score</p>
        </div>
      </section>

      {/* Bugungi baholar */}
      <section className="bg-white border-2 border-gray-200 rounded-2xl p-4 space-y-3">
        <h2 className="text-sm font-black text-gray-800">📅 Enter rating</h2>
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
          <span className="text-[11px] font-black uppercase tracking-wider text-gray-400">Grade:</span>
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
              {gradeDate} grades entered on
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
          <h2 className="text-sm font-black text-gray-800">📊 Science rating (quarter)</h2>
          {weakest && (
            <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-red-100 text-[#cc2929] border border-red-300">
              ⚠️ Slow: {weakest.name}
            </span>
          )}
          {strongest && weakest && strongest.id !== weakest.id && (
            <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-blue-100 text-[#1d4ed8] border border-blue-300">
              💪 Strong: {strongest.name}
            </span>
          )}
        </div>

        {stats.length === 0 ? (
          <p className="text-xs font-bold text-gray-400">No rating yet. Enter the first estimate above.</p>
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
                    className={`h-full rounded-full ${row.avg >= 4.5 ? 'bg-[#2563eb]' : row.avg >= 3.5 ? 'bg-[#1cb0f6]' : row.avg >= 2.5 ? 'bg-amber-400' : 'bg-[#ff4b4b]'}`}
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
        <h2 className="text-sm font-black text-gray-800">📚 Housework</h2>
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
            placeholder="Task: for example, Chapter 2, Exercise 15"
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
              className="px-3 py-2 rounded-xl font-black text-white bg-[#2563eb] shadow-[0_4px_0_#1d4ed8] active:translate-y-1 active:shadow-none"
            >
              ➕
            </button>
          </div>
        </div>

        {pendingHomework.length === 0 && doneHomework.length === 0 && (
          <p className="text-xs font-bold text-gray-400">There is no task yet.</p>
        )}

        <div className="space-y-2">
          {pendingHomework.map((h) => (
            <div key={h.id} className="border-2 border-gray-200 rounded-xl p-3 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-xs font-black text-gray-800">{h.title}</p>
                  <p className="text-[11px] font-bold text-gray-400">
                    {subjectName(h.subjectId)} • term: {h.due}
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
                  📖 Learning
                </button>
                <button
                  type="button"
                  onClick={() => openTest(h.subjectId)}
                  className="px-3 py-1.5 rounded-xl font-black text-[11px] text-white bg-[#2563eb] shadow-[0_3px_0_#1d4ed8] active:translate-y-1 active:shadow-none"
                >
                  📝 Test
                </button>
                <button
                  type="button"
                  onClick={() => update(SchoolService.toggleHomework(data, h.id))}
                  className="px-3 py-1.5 rounded-xl font-black text-[11px] text-gray-600 border-2 border-gray-200"
                >
                  ✅ Completed
                </button>
              </div>
            </div>
          ))}
        </div>

        {doneHomework.length > 0 && (
          <div className="space-y-1.5">
            <p className="text-[11px] font-black uppercase tracking-wider text-gray-400">Completed</p>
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
                  Reset
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Fanlar boshqaruvi */}
      <section className="bg-white border-2 border-gray-200 rounded-2xl p-4 space-y-3">
        <h2 className="text-sm font-black text-gray-800">🧩 Sciences</h2>
        <p className="text-[11px] font-bold text-gray-400">
          Add and remove fans. The old grades of the deleted subject are kept.
        </p>
        <div className="flex gap-2">
          <input
            type="text"
            value={newSubject}
            onChange={(e) => setNewSubject(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') submitSubject();
            }}
            placeholder="New science name"
            className="flex-1 px-3 py-2 rounded-xl border-2 border-gray-200 font-bold text-sm text-gray-700 bg-white"
          />
          <button
            type="button"
            onClick={submitSubject}
            className="px-3 py-2 rounded-xl font-black text-white bg-[#2563eb] shadow-[0_4px_0_#1d4ed8] active:translate-y-1 active:shadow-none"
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
                title="Fan off"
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
