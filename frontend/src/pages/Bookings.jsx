import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import { useAuth } from "../auth";

const STATUS = {
  pending: { label: "Ожидает", cls: "bg-amber-100 text-amber-700" },
  confirmed: { label: "Подтверждено", cls: "bg-brand-100 text-brand-700" },
  cancelled: { label: "Отменено", cls: "bg-red-100 text-red-700" },
  completed: { label: "Завершено", cls: "bg-slate-200 text-slate-600" },
};

export default function Bookings() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);

  const load = () => api.get("/bookings/").then(({ data }) => setItems(data.results ?? data));
  useEffect(() => {
    if (user) load();
  }, [user]);

  const act = async (id, action) => {
    await api.post(`/bookings/${id}/${action}/`);
    load();
  };

  if (!user)
    return (
      <p className="text-slate-500">
        <Link to="/login" className="text-brand-700">
          Войдите
        </Link>
        , чтобы увидеть свои занятия.
      </p>
    );

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Мои занятия</h1>
      {items.length === 0 ? (
        <p className="text-slate-500">Занятий пока нет.</p>
      ) : (
        <div className="space-y-3">
          {items.map((b) => {
            const st = STATUS[b.status] ?? STATUS.pending;
            const iAmTutor = user.is_tutor && b.tutor_name;
            return (
              <div key={b.id} className="card flex flex-wrap items-center justify-between gap-3 p-4">
                <div>
                  <p className="font-medium">
                    {user.is_tutor ? `Ученик: ${b.student_name}` : `Репетитор: ${b.tutor_name}`}
                  </p>
                  <p className="text-sm text-slate-500">
                    {new Date(b.start_time).toLocaleString("ru")} ·{" "}
                    {b.subject_name || "предмет не указан"} · {b.format === "online" ? "онлайн" : "офлайн"}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`rounded-full px-3 py-1 text-xs font-medium ${st.cls}`}>
                    {st.label}
                  </span>
                  {b.status === "confirmed" && b.format === "online" && (
                    <a className="btn-outline" href={b.room_url}>
                      Войти в звонок
                    </a>
                  )}
                  {iAmTutor && b.status === "pending" && (
                    <>
                      <button className="btn-primary" onClick={() => act(b.id, "confirm")}>
                        Подтвердить
                      </button>
                      <button className="btn-outline" onClick={() => act(b.id, "cancel")}>
                        Отклонить
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
