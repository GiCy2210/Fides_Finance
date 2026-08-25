export type AuthStackParamList = {
  Intro: undefined;
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
  NewPassword: undefined;
};

export type AppStackParamList = {
  Dashboard: undefined;
  Transactions: undefined;
  AddTransaction: undefined;
  Goals: undefined;
  Reports: undefined;
  Categories: undefined;
  Settings: undefined;
};

export const MAIN_TABS: { name: keyof AppStackParamList; label: string; icon: string }[] = [
  { name: "Dashboard", label: "Início", icon: "🏠" },
  { name: "Transactions", label: "Extrato", icon: "📄" },
  { name: "Goals", label: "Metas", icon: "🎯" },
  { name: "Reports", label: "Relatórios", icon: "📊" },
  { name: "Categories", label: "Categorias", icon: "🏷️" },
  { name: "Settings", label: "Ajustes", icon: "⚙️" },
];
