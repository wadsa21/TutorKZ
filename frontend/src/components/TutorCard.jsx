import { Link } from "react-router-dom";
import Stars from "./Stars";

const FORMAT_LABEL = {
  online: "Онлайн",
  offline: "Офлайн",
  both: "Онлайн / офлайн",
};

export default function TutorCard({ tutor }) {
  return (
    <Link
      to={`/tutors/${tutor.id}`}
      className="card flex flex-col gap-3 p-4 transition hover:shadow-md"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-100 text-lg font-bold text-brand-700">
          {tutor.full_name.charAt(0)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="truncate font-semibold">{tutor.full_name}</h3>
            {tutor.is_verified && (
              <span className="rounded bg-brand-50 px-1.5 py-0.5 text-xs font-medium text-brand-700">
                ✓ проверен
              </span>
            )}
          </div>
          <p className="truncate text-sm text-slate-500">{tutor.headline}</p>
          <Stars value={tutor.rating} count={tutor.reviews_count} />
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {tutor.subjects.slice(0, 3).map((s) => (
          <span
            key={s.id}
            className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600"
          >
            {s.name}
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-between text-sm">
        <span className="text-slate-500">
          {tutor.city_name || "—"} · {FORMAT_LABEL[tutor.format]}
        </span>
        <span className="font-semibold text-slate-800">
          {tutor.hourly_rate.toLocaleString("ru")} ₸/час
        </span>
      </div>
    </Link>
  );
}
