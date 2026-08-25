// Sistema "Dual-Class": Noto Serif para headlines (autoridade institucional),
// Inter para tudo que é dado, navegação e corpo de texto.
export const fontFamilies = {
  headline: "NotoSerif_700Bold",
  headlineMedium: "NotoSerif_400Regular",
  body: "Inter_400Regular",
  bodyMedium: "Inter_500Medium",
  label: "Inter_600SemiBold",
  labelBold: "Inter_700Bold",
};

// Fallback usado enquanto as fontes carregam (evita texto invisível).
export const fontFamiliesFallback = {
  headline: "serif",
  headlineMedium: "serif",
  body: "System",
  bodyMedium: "System",
  label: "System",
  labelBold: "System",
};
