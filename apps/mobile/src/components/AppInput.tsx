import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TextInputProps, View } from "react-native";

import { useAppTheme } from "../contexts/ThemeContext";
import { radius, spacing, fontSize } from "../theme/spacing";
import { fontFamilies } from "../theme/typography";

interface Props extends TextInputProps {
  label: string;
  error?: string;
}

export function AppInput({ label, error, style, ...rest }: Props) {
  const { theme } = useAppTheme();
  const [focused, setFocused] = useState(false);

  const accentColor = error ? theme.colors.danger : theme.colors.primary;
  // Repouso: apenas um traço inferior. Foco: caixa completa em 1px, na cor de destaque.
  const inputStyle = focused
    ? { borderWidth: 1, borderColor: accentColor, borderRadius: radius.sm }
    : {
        borderWidth: 0,
        borderBottomWidth: 1,
        borderColor: error ? theme.colors.danger : theme.colors.border,
        borderRadius: 0,
      };

  return (
    <View style={styles.wrapper}>
      <Text style={[styles.label, { color: theme.colors.textMuted }]}>{label.toUpperCase()}</Text>
      <TextInput
        placeholderTextColor={theme.colors.textMuted}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={[
          styles.input,
          inputStyle,
          { backgroundColor: focused ? theme.colors.surface : "transparent", color: theme.colors.text },
          style,
        ]}
        {...rest}
      />
      {error ? <Text style={[styles.error, { color: theme.colors.danger }]}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: spacing.md },
  label: {
    fontFamily: fontFamilies.label,
    fontSize: fontSize.xs,
    marginBottom: spacing.xs,
    letterSpacing: 0.6,
  },
  input: {
    fontFamily: fontFamilies.body,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.md,
    fontSize: fontSize.md,
  },
  error: { fontFamily: fontFamilies.body, fontSize: fontSize.xs, marginTop: spacing.xs },
});
