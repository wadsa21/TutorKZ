import { useEffect, useMemo, useState } from "react";
import api from "../api";
import Filters from "../components/Filters";
import TutorCard from "../components/TutorCard";

const EMPTY = {
  subject: "",
  goal: "",
  city: "",
  min_price: "",
  max_price: "",
  language: "",
  format: "",
  verified: false,
  ordering: "-rating",
  search: "",
};

export default function Home() {
  const [filters, setFilters] = useState(EMPTY);
  const [refs, setRefs] = useState({ subjects: [], cities: [], goals: [] });
  const [tutors, setTutors] = useState([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get("/subjects/"),
      api.get("/cities/"),
      api.get("/goals/"),
    ]).then(([s, c, g]) =>
      setRefs({ subjects: s.data, cities: c.data, goals: g.data })
    );
  }, []);

  const query = useMemo(() => {
    const p = {};
    for (const [k, v] of Object.entries(filters)) {
      if (v !== "" && v !== false) p[k] = v;
    }
    return p;
  }, [filters]);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => {
      api
        .get("/tutors/", { params: query })
        .then(({ data }) => {
          setTutors(data.results);
          setCount(data.count);
        })
        .finally(() => setLoading(false));
    }, 250);
    return () => clearTimeout(t);
  }, [query]);

  return (
    <div>
      <section className="mb-6 rounded-2xl bg-gradient-to-r from-brand-600 to-emerald-500 p-8 text-white">
        <h1 className="text-3xl font-bold">Найди своего репетитора в Казахстане</h1>
        <p className="mt-2 max-w-2xl text-brand-50">
          Подготовка к ЕНТ, олимпиадам и школьной программе. Онлайн и офлайн,
          на казахском и русском языках.
        </p>
        <div className="mt-4 flex max-w-xl gap-2">
          <input
            className="input flex-1 text-slate-800"
            placeholder="Поиск: математика, английский, физика…"
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-[260px_1fr]">
        <Filters value={filters} onChange={setFilters} {...refs} />

        <div>
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm text-slate-500">
              {loading ? "Загрузка…" : `Найдено репетиторов: ${count}`}
            </p>
            <select
              className="input w-auto"
              value={filters.ordering}
              onChange={(e) => setFilters({ ...filters, ordering: e.target.value })}
            >
              <option value="-rating">По рейтингу</option>
              <option value="hourly_rate">Сначала дешевле</option>
              <option value="-hourly_rate">Сначала дороже</option>
              <option value="-experience_years">По опыту</option>
            </select>
          </div>

          {tutors.length === 0 && !loading ? (
            <div className="card p-8 text-center text-slate-500">
              Никого не нашли. Попробуйте смягчить фильтры.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {tutors.map((t) => (
                <TutorCard key={t.id} tutor={t} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
