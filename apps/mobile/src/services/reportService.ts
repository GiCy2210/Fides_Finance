import { api } from "./api";
import { CategoryReport } from "../types/models";

export const reportService = {
  byCategory: (month?: string) => api.get<CategoryReport[]>(`/reports/by-category${month ? `?month=${month}` : ""}`),
};
