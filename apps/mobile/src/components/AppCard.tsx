import React from 'react';
import { View, StyleSheet, ViewProps } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { spacing, radius } from '../theme/spacing';

export const AppCard: React.FC<ViewProps> = ({ children, style, ...rest }) => {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
          borderRadius: radius.lg, // Usando o token de radius
          padding: spacing.lg,     // Usando o token de espaçamento
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderWidth: 1, // Flat design sem sombras, como pedido na spec
    marginBottom: spacing.md,
  },
});