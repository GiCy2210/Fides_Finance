import { api } from "./api";
import { DashboardSummary } from "../types/models";

export const dashboardService = {
  summary: () => api.get<DashboardSummary>("/dashboard/summary"),
};
