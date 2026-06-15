import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold">
          <span className="rounded-lg bg-brand-600 px-2 py-1 text-white">Tutor</span>
          <span className="text-brand-700">KZ</span>
        </Link>
        <nav className="flex items-center gap-3 text-sm">
          {user ? (
            <>
              <Link to="/bookings" className="text-slate-600 hover:text-brand-700">
                Мои занятия
              </Link>
              <span className="text-slate-400">
                {user.first_name || user.username}
                {user.is_tutor && " · репетитор"}
              </span>
              <button
                onClick={() => {
                  logout();
                  navigate("/");
                }}
                className="btn-outline"
              >
                Выйти
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-outline">
                Войти
              </Link>
              <Link to="/register" className="btn-primary">
                Регистрация
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
