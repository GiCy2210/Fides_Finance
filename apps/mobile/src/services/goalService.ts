import { api } from "./api";
import { Goal } from "../types/models";

export const goalService = {
  list: () => api.get<Goal[]>("/goals"),
  create: (data: { name: string; target_amount: number; current_amount?: number; deadline?: string }) =>
    api.post<Goal>("/goals", data),
  update: (id: string, data: Partial<Goal>) => api.put<Goal>(`/goals/${id}`, data),
  remove: (id: string) => api.delete<void>(`/goals/${id}`),
};
