import { palette } from "./palette";
import { AppTheme } from "./types";

export const lightTheme: AppTheme = {
  mode: "light",
  colors: {
    background: palette.surface,
    surface: palette.surfaceContainerLowest,
    surfaceAlt: palette.surfaceContainerLow,
    primary: palette.primary,
    primaryLight: palette.primaryContainer,
    text: palette.onSurface,
    textMuted: palette.onSurfaceVariant,
    border: palette.outlineVariant,
    // Item da spec: azul primário para tendência de alta (receita),
    // vermelho funcional reservado para dados em queda (despesa).
    success: palette.primary,
    danger: palette.error,
  },
};

export const darkTheme: AppTheme = {
  mode: "dark",
  colors: {
    background: "#141414",
    surface: palette.inverseSurface,
    surfaceAlt: "#3a3a3a",
    primary: palette.inversePrimary,
    primaryLight: palette.primaryContainer,
    text: palette.inverseOnSurface,
    textMuted: "#c6c6c6",
    border: "#4a4a4a",
    success: palette.inversePrimary,
    danger: "#ffb4ab",
  },
};
