import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";
import { useAuth } from "../auth";
import Stars from "../components/Stars";

export default function TutorDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [tutor, setTutor] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [msg, setMsg] = useState("");

  const load = () => {
    api.get(`/tutors/${id}/`).then(({ data }) => setTutor(data));
    api.get("/reviews/", { params: { tutor: id } }).then(({ data }) => setReviews(data));
  };
  useEffect(load, [id]);

  if (!tutor) return <p className="text-slate-500">Загрузка…</p>;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_340px]">
      <div className="space-y-6">
        <div className="card p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-100 text-2xl font-bold text-brand-700">
              {tutor.full_name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold">{tutor.full_name}</h1>
                {tutor.is_verified && (
                  <span className="rounded bg-brand-50 px-2 py-0.5 text-sm text-brand-700">
                    ✓ проверен
                  </span>
                )}
              </div>
              <p className="text-slate-600">{tutor.headline}</p>
              <div className="mt-1">
                <Stars value={tutor.rating} count={tutor.reviews_count} />
              </div>
              <p className="mt-1 text-sm text-slate-500">
                Опыт: {tutor.experience_years} лет · {tutor.city_name || "город не указан"}
              </p>
            </div>
          </div>

          <p className="mt-4 whitespace-pre-line text-slate-700">{tutor.bio}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {tutor.subjects.map((s) => (
              <span key={s.id} className="rounded-full bg-slate-100 px-3 py-1 text-sm">
                {s.name}
              </span>
            ))}
            {tutor.goals.map((g) => (
              <span key={g.id} className="rounded-full bg-brand-50 px-3 py-1 text-sm text-brand-700">
                {g.name}
              </span>
            ))}
          </div>
          <div className="mt-3 text-sm text-slate-500">
            Язык: {tutor.teaches_in_kazakh && "казахский "}
            {tutor.teaches_in_russian && "русский"}
          </div>
        </div>

        <ReviewsBlock
          reviews={reviews}
          tutorId={id}
          user={user}
          onAdded={load}
          msg={msg}
          setMsg={setMsg}
        />
      </div>

      <BookingPanel tutor={tutor} user={user} />
    </div>
  );
}

function BookingPanel({ tutor, user }) {
  const [form, setForm] = useState({
    start_time: "",
    duration_minutes: 60,
    format: "online",
    subject: "",
    note: "",
  });
  const [done, setDone] = useState("");
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      await api.post("/bookings/", {
        tutor: tutor.id,
        ...form,
        subject: form.subject || null,
      });
      setDone("Заявка отправлена! Репетитор подтвердит занятие.");
    } catch (e) {
      setErr("Не удалось забронировать. Проверьте поля.");
    }
  };

  return (
    <div className="card h-fit space-y-3 p-5">
      <p className="text-2xl font-bold">
        {tutor.hourly_rate.toLocaleString("ru")} ₸
        <span className="text-base font-normal text-slate-500"> / час</span>
      </p>

      {!user ? (
        <p className="text-sm text-slate-500">
          Войдите, чтобы записаться на занятие.
        </p>
      ) : done ? (
        <p className="rounded-lg bg-brand-50 p-3 text-sm text-brand-700">{done}</p>
      ) : (
        <form onSubmit={submit} className="space-y-3">
          <div>
            <label className="mb-1 block text-sm text-slate-500">Дата и время</label>
            <input
              type="datetime-local"
              required
              className="input"
              value={form.start_time}
              onChange={(e) => setForm({ ...form, start_time: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-slate-500">Предмет</label>
            <select
              className="input"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
            >
              <option value="">— выбрать —</option>
              {tutor.subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm text-slate-500">Формат</label>
            <select
              className="input"
              value={form.format}
              onChange={(e) => setForm({ ...form, format: e.target.value })}
            >
              <option value="online">Онлайн (видеозвонок)</option>
              <option value="offline">Офлайн</option>
            </select>
          </div>
          <textarea
            className="input"
            rows={2}
            placeholder="Комментарий репетитору…"
            value={form.note}
            onChange={(e) => setForm({ ...form, note: e.target.value })}
          />
          {err && <p className="text-sm text-red-600">{err}</p>}
          <button className="btn-primary w-full">Записаться</button>
        </form>
      )}
    </div>
  );
}

function ReviewsBlock({ reviews, tutorId, user, onAdded, msg, setMsg }) {
  const [rating, setRating] = useState(5);
  const submit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      await api.post("/reviews/", { tutor: tutorId, rating, comment: e.target.comment.value });
      e.target.reset();
      setRating(5);
      onAdded();
    } catch {
      setMsg("Отзыв можно оставить один раз и только авторизованным.");
    }
  };

  return (
    <div className="card p-6">
      <h2 className="mb-3 text-lg font-semibold">Отзывы ({reviews.length})</h2>

      {user && (
        <form onSubmit={submit} className="mb-5 space-y-2 rounded-lg bg-slate-50 p-3">
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-500">Оценка:</span>
            <select
              className="input w-auto"
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
            >
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} ★
                </option>
              ))}
            </select>
          </div>
          <textarea name="comment" className="input" rows={2} placeholder="Ваш отзыв…" />
          {msg && <p className="text-sm text-red-600">{msg}</p>}
          <button className="btn-outline">Оставить отзыв</button>
        </form>
      )}

      <div className="space-y-3">
        {reviews.length === 0 && (
          <p className="text-sm text-slate-400">Пока нет отзывов.</p>
        )}
        {reviews.map((r) => (
          <div key={r.id} className="border-b border-slate-100 pb-3 last:border-0">
            <div className="flex items-center justify-between">
              <span className="font-medium">{r.author_name}</span>
              <Stars value={r.rating} />
            </div>
            {r.comment && <p className="mt-1 text-sm text-slate-600">{r.comment}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
