import api from "./client";
import type { Order, OrderItem } from "../types";

export async function createOrder(items: OrderItem[]): Promise<Order> {
  const { data } = await api.post<Order>("/orders", { items });
  return data;
}

export async function fetchOrders(): Promise<Order[]> {
  const { data } = await api.get<Order[]>("/orders");
  return data;
}