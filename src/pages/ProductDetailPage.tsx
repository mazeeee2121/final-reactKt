import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { fetchProduct } from "../api/products";
import type { Product, AsyncState } from "../types";
import { useCartStore } from "../store/cartStore";
import { useAuthStore } from "../store/authStore";
import { Loader } from "../components/Loader";

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const productId = Number(id);
  const navigate = useNavigate();

  const [state, setState] = useState<AsyncState<Product>>({ status: "loading" });

  const token = useAuthStore((store) => store.token);
  const addToCart = useCartStore((store) => store.add);
  const removeFromCart = useCartStore((store) => store.remove);
  const cartItem = useCartStore((store) =>
    store.items.find((item) => item.product_id === productId)
  );

  const load = async () => {
    setState({ status: "loading" });
    try {
      const data = await fetchProduct(productId);
      setState({ status: "success", data });
    } catch (error: unknown) {
      setState({ status: "error", message: "Ошибка загрузки" });
    }
  };

  useEffect(() => {
    load();
  }, [productId]);

  const handleAddToCart = () => {
    if (!token) {
      navigate("/login");
      return;
    }
    addToCart(productId);
  };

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

  const product = state.data;

  return (
    <div>
      <Link to="/" className="mb-6 inline-block text-sm text-neutral-500 hover:text-black">
      Назад
      </Link>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="aspect-square overflow-hidden rounded bg-neutral-100">
          {product.image_url ? (
            <img
              src={product.image_url}
              alt={product.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-neutral-400">нет фото</div>
          )}
        </div>
        <div>
          <p className="text-xs uppercase text-neutral-400">{product.brand}</p>
          <h1 className="mt-1 text-2xl font-bold">{product.title}</h1>
          <p className="mt-3 text-neutral-600">{product.description}</p>
          <p className="mt-3 text-sm text-neutral-500">Размер: {product.size}</p>
          <p className="mt-4 text-2xl font-bold">{product.price} ₽</p>

          <button
            onClick={handleAddToCart}
            className="mt-6 w-full rounded bg-black px-4 py-3 font-medium text-white hover:bg-neutral-800"
          >
            Добавить в корзину
          </button>

          {cartItem && (
            <div className="mt-3 flex items-center justify-between text-sm">
              <span className="text-neutral-500">
                В корзине: {cartItem.quantity} шт.
              </span>
              <button
                onClick={() => removeFromCart(product.id)}
                className="text-red-600 hover:underline"
              >
                Убрать
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}