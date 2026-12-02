import { Link, Outlet, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { useCartStore, selectTotal } from "../store/cartStore";

export function Layout() {
  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);
  const totalQuantity = useCartStore(selectTotal);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <header className="border-b border-neutral-200">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <Link to="/" className="text-lg font-bold">
            SNKR<span className="text-lime-500">.</span>
          </Link>

          <nav className="flex items-center gap-4 text-sm">
            {token ? (
              <>
                <Link
                  to="/orders"
                  className="text-neutral-600 hover:text-black"
                >
                  Заказы ({totalQuantity})
                </Link>
                <button
                  onClick={handleLogout}
                  className="rounded border border-neutral-300 px-3 py-1 hover:bg-neutral-100"
                >
                  Выйти
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="rounded bg-black px-4 py-1.5 text-white hover:bg-neutral-800"
              >
                Войти
              </Link>
            )}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}