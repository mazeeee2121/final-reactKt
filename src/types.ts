export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  image_url?: string | null;
  brand: string;
  size: number;
}

export interface User {
  id: number;
  username: string;
  role: "admin" | "user";
}

export interface OrderItem {
  product_id: number;
  quantity: number;
}

export interface Order {
  id: number;
  user_id: number;
  total: number;
  items: OrderItem[];
  created_at: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
}

export type AsyncState<T> =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; data: T };
  