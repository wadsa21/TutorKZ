import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    first_name: "",
    email: "",
    password: "",
    role: "student",
  });
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      await register(form);
      navigate("/");
    } catch (e) {
      const data = e.response?.data;
      setErr(
        data ? Object.values(data).flat().join(" ") : "Ошибка регистрации."
      );
    }
  };

  return (
    <div className="mx-auto max-w-sm">
      <div className="card space-y-4 p-6">
        <h1 className="text-xl font-bold">Регистрация</h1>
        <form onSubmit={submit} className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setForm({ ...form, role: "student" })}
              className={`btn ${form.role === "student" ? "bg-brand-600 text-white" : "border border-slate-300 bg-white"}`}
            >
              Я ученик
            </button>
            <button
              type="button"
              onClick={() => setForm({ ...form, role: "tutor" })}
              className={`btn ${form.role === "tutor" ? "bg-brand-600 text-white" : "border border-slate-300 bg-white"}`}
            >
              Я репетитор
            </button>
          </div>
          <input
            className="input"
            placeholder="Логин"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
          />
          <input
            className="input"
            placeholder="Имя"
            value={form.first_name}
            onChange={(e) => setForm({ ...form, first_name: e.target.value })}
          />
          <input
            type="email"
            className="input"
            placeholder="Email (необязательно)"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            type="password"
            className="input"
            placeholder="Пароль (мин. 6 символов)"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          {err && <p className="text-sm text-red-600">{err}</p>}
          <button className="btn-primary w-full">Создать аккаунт</button>
        </form>
        <p className="text-center text-sm text-slate-500">
          Уже есть аккаунт?{" "}
          <Link to="/login" className="text-brand-700">
            Войти
          </Link>
        </p>
      </div>
    </div>
  );
}
