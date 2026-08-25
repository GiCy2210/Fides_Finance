import React from 'react';
import { TouchableOpacity, Text, StyleSheet, TouchableOpacityProps } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { spacing, radius } from '../theme/spacing';
import { fontFamilies, fontSize } from '../theme/typography';

interface AppButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'digital';
}

export const AppButton: React.FC<AppButtonProps> = ({ title, variant = 'primary', style, ...rest }) => {
  const { theme } = useTheme();

  // Fundo dinâmico baseado na variante
  const getBackgroundColor = () => {
    if (variant === 'primary') return theme.colors.text; // Botão de autoridade (preto no light, branco no dark)
    if (variant === 'digital') return theme.colors.primaryLight; // Azul digital
    return 'transparent'; // Secundário
  };

  // Cor do texto
  const getTextColor = () => {
    if (variant === 'primary') return theme.colors.background;
    if (variant === 'digital') return '#ffffff';
    return theme.colors.text;
  };

  return (
    <TouchableOpacity
      style={[
        styles.button,
        { 
          backgroundColor: getBackgroundColor(),
          borderRadius: radius.md,
          borderColor: variant === 'secondary' ? theme.colors.border : 'transparent',
          borderWidth: variant === 'secondary' ? 1 : 0,
        },
        style,
      ]}
      {...rest}
    >
      <Text style={[styles.text, { color: getTextColor() }]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontFamily: fontFamilies.label,
    fontSize: fontSize.md,
    letterSpacing: 0.5,
  },
});