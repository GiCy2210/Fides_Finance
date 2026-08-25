import React from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text } from "react-native";

import { useAppTheme } from "../contexts/ThemeContext";
import { radius, spacing, fontSize } from "../theme/spacing";
import { fontFamilies } from "../theme/typography";

interface Props {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "ghost";
  loading?: boolean;
  disabled?: boolean;
}

export function AppButton({ title, onPress, variant = "primary", loading, disabled }: Props) {
  const { theme, mode } = useAppTheme();
  const isDisabled = disabled || loading;

  const backgroundColor = variant === "primary" ? theme.colors.primary : "transparent";
  const textColor = variant === "primary" ? (mode === "dark" ? theme.colors.text : "#FFFFFF") : theme.colors.primary;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        { backgroundColor, opacity: isDisabled ? 0.5 : pressed ? 0.85 : 1 },
        variant === "secondary" && { borderWidth: 1, borderColor: theme.colors.border },
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <Text style={[styles.text, { color: variant === "ghost" ? theme.colors.textMuted : textColor }]}>
          {title.toUpperCase()}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontFamily: fontFamilies.label,
    fontSize: fontSize.sm,
    letterSpacing: 0.6,
  },
});
