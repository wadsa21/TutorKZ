export default function Filters({ value, onChange, subjects, cities, goals }) {
  const set = (patch) => onChange({ ...value, ...patch });

  return (
    <aside className="card h-fit space-y-4 p-4 text-sm">
      <h2 className="font-semibold">Фильтры</h2>

      <div>
        <label className="mb-1 block text-slate-500">Предмет</label>
        <select
          className="input"
          value={value.subject}
          onChange={(e) => set({ subject: e.target.value })}
        >
          <option value="">Все предметы</option>
          {subjects.map((s) => (
            <option key={s.id} value={s.slug}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-slate-500">Цель</label>
        <select
          className="input"
          value={value.goal}
          onChange={(e) => set({ goal: e.target.value })}
        >
          <option value="">Любая</option>
          {goals.map((g) => (
            <option key={g.id} value={g.slug}>
              {g.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1 block text-slate-500">Город</label>
        <select
          className="input"
          value={value.city}
          onChange={(e) => set({ city: e.target.value })}
        >
          <option value="">Все города</option>
          {cities.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="mb-1 block text-slate-500">Цена от</label>
          <input
            type="number"
            className="input"
            placeholder="0"
            value={value.min_price}
            onChange={(e) => set({ min_price: e.target.value })}
          />
        </div>
        <div>
          <label className="mb-1 block text-slate-500">до, ₸</label>
          <input
            type="number"
            className="input"
            placeholder="10000"
            value={value.max_price}
            onChange={(e) => set({ max_price: e.target.value })}
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-slate-500">Язык обучения</label>
        <select
          className="input"
          value={value.language}
          onChange={(e) => set({ language: e.target.value })}
        >
          <option value="">Любой</option>
          <option value="kk">Казахский</option>
          <option value="ru">Русский</option>
        </select>
      </div>

      <div>
        <label className="mb-1 block text-slate-500">Формат</label>
        <select
          className="input"
          value={value.format}
          onChange={(e) => set({ format: e.target.value })}
        >
          <option value="">Любой</option>
          <option value="online">Онлайн</option>
          <option value="offline">Офлайн</option>
          <option value="both">Онлайн и офлайн</option>
        </select>
      </div>

      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={value.verified}
          onChange={(e) => set({ verified: e.target.checked })}
        />
        Только проверенные
      </label>

      <button
        className="btn-outline w-full"
        onClick={() =>
          onChange({
            subject: "",
            goal: "",
            city: "",
            min_price: "",
            max_price: "",
            language: "",
            format: "",
            verified: false,
            ordering: value.ordering,
            search: "",
          })
        }
      >
        Сбросить
      </button>
    </aside>
  );
}
