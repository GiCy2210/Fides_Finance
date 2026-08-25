import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet, TextInputProps } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { spacing, radius } from '../theme/spacing';
import { fontFamilies, fontSize } from '../theme/typography';

interface AppInputProps extends TextInputProps {
  label?: string;
}

export const AppInput: React.FC<AppInputProps> = ({ label, style, onFocus, onBlur, ...rest }) => {
  const { theme } = useTheme();
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.container}>
      {label && (
        <Text style={[styles.label, { color: theme.colors.textMuted }]}>
          {label.toUpperCase()}
        </Text>
      )}
      <TextInput
        style={[
          styles.input,
          {
            color: theme.colors.text,
            backgroundColor: theme.colors.surfaceAlt,
            // Regra da spec: borda muda para caixa completa e azul no foco
            borderWidth: isFocused ? 1 : 0,
            borderBottomWidth: 1, 
            borderColor: isFocused ? theme.colors.primaryLight : theme.colors.border,
            borderRadius: isFocused ? radius.sm : 0,
          },
          style,
        ]}
        placeholderTextColor={theme.colors.textMuted}
        onFocus={(e) => {
          setIsFocused(true);
          if (onFocus) onFocus(e);
        }}
        onBlur={(e) => {
          setIsFocused(false);
          if (onBlur) onBlur(e);
        }}
        {...rest}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
  },
  label: {
    fontFamily: fontFamilies.label,
    fontSize: fontSize.xs,
    marginBottom: spacing.sm,
    letterSpacing: 1,
  },
  input: {
    fontFamily: fontFamilies.body,
    fontSize: fontSize.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
});