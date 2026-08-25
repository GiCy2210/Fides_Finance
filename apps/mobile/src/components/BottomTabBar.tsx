import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useNavigation, useNavigationState } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { useAppTheme } from "../contexts/ThemeContext";
import { spacing, fontSize } from "../theme/spacing";
import { fontFamilies } from "../theme/typography";
import { AppStackParamList, MAIN_TABS } from "../navigation/types";

export function BottomTabBar() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const activeRoute = useNavigationState((state) => state?.routes[state.index]?.name);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.border }]}>
      {MAIN_TABS.map((tab) => {
        const isActive = activeRoute === tab.name;
        return (
          <Pressable
            key={tab.name}
            style={styles.tab}
            onPress={() => navigation.navigate(tab.name as never)}
          >
            <Text style={styles.icon}>{tab.icon}</Text>
            <Text style={[styles.label, { color: isActive ? theme.colors.primary : theme.colors.textMuted }]}>
              {tab.label.toUpperCase()}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    borderTopWidth: 1,
    paddingTop: spacing.sm,
    paddingBottom: spacing.sm,
  },
  tab: { flex: 1, alignItems: "center", justifyContent: "center" },
  icon: { fontSize: fontSize.md },
  label: { fontFamily: fontFamilies.labelBold, fontSize: 9, letterSpacing: 0.7, marginTop: 2 },
});
