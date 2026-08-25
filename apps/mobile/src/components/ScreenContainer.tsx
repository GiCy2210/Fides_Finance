import React from 'react';
import { SafeAreaView, StyleSheet, View, ViewProps } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { spacing } from '../theme/spacing';

export const ScreenContainer: React.FC<ViewProps> = ({ children, style, ...rest }) => {
  const { theme } = useTheme();

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.colors.background }]}>
      <View style={[styles.container, style]} {...rest}>
        {children}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: spacing.lg, // O "gutter" da sua spec
    paddingTop: spacing.lg,
  },
});