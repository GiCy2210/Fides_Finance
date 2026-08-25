import React from "react";
import { StyleSheet, View, ViewProps } from "react-native";

import { useAppTheme } from "../contexts/ThemeContext";
import { radius, spacing } from "../theme/spacing";

export function AppCard({ style, children, ...rest }: ViewProps) {
  const { theme } = useAppTheme();
  return (
    <View
      style={[styles.card, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }, style]}
      {...rest}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.lg,
    // Profundidade via contorno, não sombra — item "Elevation & Depth" do design system.
  },
});
