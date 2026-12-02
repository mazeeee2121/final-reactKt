import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchProducts } from "../api/products";
import type { Product, AsyncState } from "../types";
import { Loader } from "../components/Loader";

export default function ProductsPage() {
  const [state, setState] = useState<AsyncState<Product[]>>({ status: "loading" });

  const load = async () => {
    setState({ status: "loading" });
    try {
      const data = await fetchProducts();
      setState({ status: "success", data });
      } catch (error: unknown) {
      setState({ status: "error", message: "Ошибка загрузки"});
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (state.status === "loading") return <Loader />;

  if (state.status === "error") {
    return (
      <div className="rounded border border-red-300 bg-red-50 p-6 text-center">
        <p className="text-red-700">{state.message}</p>
        <button onClick={load} className="mt-3 rounded bg-red-600 px-4 py-1.5 text-white">
          Повторить
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Кроссовки</h1>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {state.data.map((product) => (
          <Link
            key={product.id}
            to={`/products/${product.id}`}
            className="block rounded border border-neutral-200 p-3 transition hover:border-neutral-400"
          >
            <div className="mb-3 aspect-square overflow-hidden rounded bg-neutral-100">
              {product.image_url ? (
                <img
                  src={product.image_url}
                  alt={product.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-neutral-400">
                  нет фото
                </div>
              )}
            </div>
            <p className="text-xs uppercase text-neutral-400">{product.brand}</p>
            <p className="font-semibold">{product.title}</p>
            <p className="mt-1 text-sm text-neutral-500 line-clamp-2">
              {product.description}
            </p>
            <div className="mt-3 flex items-center justify-between">
              <span className="font-bold">{product.price} ₽</span>
              <span className="text-sm text-neutral-400">размер {product.size}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}