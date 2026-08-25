export interface User {
  id: string;
  name: string;
  email: string;
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string | null;
  color: string | null;
  type: "receita" | "despesa";
}

export interface Transaction {
  id: string;
  type: "receita" | "despesa";
  amount: number;
  description: string | null;
  date: string;
  category: Category | null;
}

export interface Goal {
  id: string;
  name: string;
  target_amount: number;
  current_amount: number;
  deadline: string | null;
  progress_percent: number;
}

export interface DashboardSummary {
  month: string;
  total_receitas: number;
  total_despesas: number;
  saldo: number;
  recent_transactions: Transaction[];
}

export interface CategoryReport {
  category: string | null;
  color: string | null;
  type: "receita" | "despesa";
  total: number;
}
