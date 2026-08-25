export type ThemeMode = "light" | "dark";

export interface ThemeColors {
  background: string;
  surface: string;
  surfaceAlt: string;
  primary: string;
  primaryLight: string;
  text: string;
  textMuted: string;
  border: string;
  success: string;
  danger: string;
}

export interface AppTheme {
  mode: ThemeMode;
  colors: ThemeColors;
}
