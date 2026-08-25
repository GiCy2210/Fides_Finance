import React from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAppTheme } from "../contexts/ThemeContext";
import { spacing } from "../theme/spacing";
import { BottomTabBar } from "./BottomTabBar";

interface Props {
  children: React.ReactNode;
  style?: ViewStyle;
  padded?: boolean;
  tabBar?: boolean;
}

export function ScreenContainer({ children, style, padded = true, tabBar = false }: Props) {
  const { theme } = useAppTheme();

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.colors.background }]} edges={["top", "left", "right"]}>
      <View style={[styles.flex, padded && styles.padded, style]}>{children}</View>
      {tabBar ? <BottomTabBar /> : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  flex: { flex: 1 },
  padded: { paddingHorizontal: spacing.lg },
});
