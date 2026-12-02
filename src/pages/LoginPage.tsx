import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api/auth";
import { useAuthStore } from "../store/authStore";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const setToken = useAuthStore((s) => s.login);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError("Заполните все поля");
      return;
    }
    try {
      const data = await login(username, password);
      setToken(data.access_token);
      navigate("/");
    } catch {
      setError("Неверный логин или пароль");
    }
  };

  return (
    <div className="mx-auto mt-12 max-w-sm rounded border border-neutral-200 p-6">
      <h1 className="mb-4 text-xl font-bold">Вход</h1>

      {error && (
        <p className="mb-3 rounded bg-red-50 p-2 text-sm text-red-700">{error}</p>
      )}

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          className="w-full rounded border border-neutral-300 px-3 py-2 focus:border-black focus:outline-none"
          placeholder="Логин"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          className="w-full rounded border border-neutral-300 px-3 py-2 focus:border-black focus:outline-none"
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          type="submit"
          className="w-full rounded bg-black px-4 py-2 font-medium text-white hover:bg-neutral-800"
        >
          Войти
        </button>
      </form>
    </div>
  );
}