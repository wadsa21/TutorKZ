export default function Stars({ value = 0, count }) {
  const full = Math.round(value || 0);
  return (
    <span className="inline-flex items-center gap-1 text-sm">
      <span className="text-amber-400">
        {"★".repeat(full)}
        <span className="text-slate-300">{"★".repeat(5 - full)}</span>
      </span>
      {value ? (
        <span className="font-medium text-slate-700">{value.toFixed(1)}</span>
      ) : (
        <span className="text-slate-400">нет оценок</span>
      )}
      {count != null && count > 0 && (
        <span className="text-slate-400">({count})</span>
      )}
    </span>
  );
}
