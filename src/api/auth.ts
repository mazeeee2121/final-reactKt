import api from "./client";
import type { TokenResponse} from "../types";

export async function login(
  username: string,
  password: string
): Promise<TokenResponse> {
  const { data } = await api.post<TokenResponse>("/auth/login", {
    username,
    password,
  });
  return data;
}
