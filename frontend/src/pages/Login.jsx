import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      await login(form.username, form.password);
      navigate("/");
    } catch {
      setErr("Неверный логин или пароль.");
    }
  };

  return (
    <div className="mx-auto max-w-sm">
      <div className="card space-y-4 p-6">
        <h1 className="text-xl font-bold">Вход</h1>
        <form onSubmit={submit} className="space-y-3">
          <input
            className="input"
            placeholder="Логин"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
          />
          <input
            type="password"
            className="input"
            placeholder="Пароль"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          {err && <p className="text-sm text-red-600">{err}</p>}
          <button className="btn-primary w-full">Войти</button>
        </form>
        <p className="text-center text-sm text-slate-500">
          Нет аккаунта?{" "}
          <Link to="/register" className="text-brand-700">
            Зарегистрироваться
          </Link>
        </p>
      </div>
    </div>
  );
}
