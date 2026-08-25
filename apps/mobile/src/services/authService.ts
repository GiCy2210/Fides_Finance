import { api } from "./api";
import { tokenStorage } from "./storage";
import { User } from "../types/models";

interface AuthResponse {
  user: User;
  access_token: string;
}

export const authService = {
  async register(name: string, email: string, password: string): Promise<User> {
    const res = await api.post<AuthResponse>("/auth/register", { name, email, password });
    await tokenStorage.set(res.access_token);
    return res.user;
  },

  async login(email: string, password: string): Promise<User> {
    const res = await api.post<AuthResponse>("/auth/login", { email, password });
    await tokenStorage.set(res.access_token);
    return res.user;
  },

  async me(): Promise<User> {
    return api.get<User>("/auth/me");
  },

  async logout(): Promise<void> {
    await tokenStorage.clear();
  },
};
