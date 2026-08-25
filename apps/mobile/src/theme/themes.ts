import { palette } from "./palette";
import { AppTheme } from "./types";

export const lightTheme: AppTheme = {
  mode: "light",
  colors: {
    background: palette.surfaceBright,
    surface: palette.surfaceContainerLowest,
    surfaceAlt: palette.surfaceContainerLow,
    
    primary: palette.primary,
    primaryLight: palette.primaryContainer,
    
    text: palette.onSurface,
    textMuted: palette.onSurfaceVariant,
    
    border: palette.outlineVariant,
    
    // Regra da spec: Azul digital para sucesso/alta, vermelho funcional para erro/queda
    success: palette.primaryContainer,
    danger: palette.error,
  },
};

export const darkTheme: AppTheme = {
  mode: "dark",
  colors: {
    background: "#1a1c1c", // Fundo super escuro para um ar elegante
    surface: palette.inverseSurface,
    surfaceAlt: palette.onSurfaceVariant,
    
    primary: palette.inversePrimary,
    primaryLight: palette.onPrimaryContainer,
    
    text: palette.inverseOnSurface,
    textMuted: palette.outlineVariant,
    
    border: palette.outline,
    
    success: palette.inversePrimary,
    danger: palette.errorContainer,
  },
};