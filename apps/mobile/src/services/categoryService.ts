import { api } from "./api";
import { Category } from "../types/models";

export const categoryService = {
  list: () => api.get<Category[]>("/categories"),
  create: (data: Partial<Category>) => api.post<Category>("/categories", data),
  update: (id: string, data: Partial<Category>) => api.put<Category>(`/categories/${id}`, data),
  remove: (id: string) => api.delete<void>(`/categories/${id}`),
};
