import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="py-20 text-center">
      <h1 className="text-5xl font-bold">404</h1>
      <p className="mt-3 text-neutral-500">Страница не найдена</p>
      <Link to="/" className="mt-6 inline-block rounded bg-black px-5 py-2 text-white">
        На главную
      </Link>
    </div>
  );
}