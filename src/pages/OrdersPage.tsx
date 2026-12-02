import { useEffect, useState } from "react";
import { fetchOrders, createOrder } from "../api/orders";
import type { Order, AsyncState } from "../types";
import { useCartStore } from "../store/cartStore";
import { Loader } from "../components/Loader";

export default function OrdersPage() {
  const [state, setState] = useState<AsyncState<Order[]>>({ status: "loading" });
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);
  const { items, clear } = useCartStore();

  const load = async () => {
    setState({ status: "loading" });
    try {
      const data = await fetchOrders();
      setState({ status: "success", data });
    } catch (error: unknown) {
      setState({
        status: "error",
        message: error instanceof Error ? error.message : "Ошибка",
      });
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleOrder = async () => {
    if (items.length === 0) return;
    setCreating(true);
    setCreateError(null);
    try {
      await createOrder(items);
      clear();
      load();
    } catch (error) {
      setCreateError(error instanceof Error ? error.message : "Ошибка при создании заказа");
    } finally {
      setCreating(false);
    }
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Мои заказы</h1>
        <button
          onClick={handleOrder}
          disabled={items.length === 0 || creating}
          className="rounded bg-black px-5 py-2 text-sm font-medium text-white hover:bg-neutral-800 disabled:bg-neutral-300"
        >
          {creating ? "Оформляем..." : `Оформить заказ (${items.length})`}
        </button>
      </div>

      {createError && (
        <div className="mb-4 rounded border border-red-300 bg-red-50 p-3 text-sm text-red-700">
          {createError}
        </div>
      )}

      {state.status === "loading" && <Loader />}

      {state.status === "error" && (
        <div className="rounded border border-red-300 bg-red-50 p-6 text-center">
          <p className="text-red-700">{state.message}</p>
          <button onClick={load} className="mt-3 rounded bg-red-600 px-4 py-1.5 text-white">
            Повторить
          </button>
        </div>
      )}

      {state.status === "success" &&
        (state.data.length === 0 ? (
          <p className="rounded border border-dashed border-neutral-300 p-8 text-center text-neutral-500">
            Заказов пока нет.
          </p>
        ) : (
          <div className="space-y-3">
            {state.data.map((order) => (
              <div key={order.id} className="rounded border border-neutral-200 p-4">
                <div className="flex items-center justify-between">
                  <p className="font-semibold">Заказ №{order.id}</p>
                  <p className="font-bold">{order.total} ₽</p>
                </div>
                <p className="mt-1 text-sm text-neutral-500">
                  {new Date(order.created_at).toLocaleString()}
                </p>
                <ul className="mt-2 text-sm text-neutral-600">
                  {order.items.map((item) => (
                    <li key={item.product_id}>
                      Товар #{item.product_id} × {item.quantity}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ))}
    </div>
  );
}