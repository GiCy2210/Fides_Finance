import { api } from "./api";
import { Transaction } from "../types/models";

export interface TransactionFilters {
  start_date?: string;
  end_date?: string;
  type?: "receita" | "despesa";
  category_id?: string;
}

function buildQuery(filters?: TransactionFilters): string {
  if (!filters) return "";
  const params = Object.entries(filters)
    .filter(([, v]) => v !== undefined && v !== "")
    .map(([k, v]) => `${k}=${encodeURIComponent(v as string)}`);
  return params.length ? `?${params.join("&")}` : "";
}

export const transactionService = {
  list: (filters?: TransactionFilters) => api.get<Transaction[]>(`/transactions${buildQuery(filters)}`),
  create: (data: {
    type: "receita" | "despesa";
    amount: number;
    date: string;
    description?: string;
    category_id?: string;
  }) => api.post<Transaction>("/transactions", data),
  update: (id: string, data: Partial<Transaction>) => api.put<Transaction>(`/transactions/${id}`, data),
  remove: (id: string) => api.delete<void>(`/transactions/${id}`),
};
