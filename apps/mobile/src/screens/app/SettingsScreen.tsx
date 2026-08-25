import React from "react";
import { Pressable, StyleSheet, Switch, Text, View } from "react-native";

import { AppCard } from "../../components/AppCard";
import { ScreenContainer } from "../../components/ScreenContainer";
import { useAppTheme } from "../../contexts/ThemeContext";
import { useAuth } from "../../contexts/AuthContext";
import { spacing, fontSize } from "../../theme/spacing";
import { fontFamilies } from "../../theme/typography";

export function SettingsScreen() {
  const { theme, mode, toggleTheme } = useAppTheme();
  const { user, logout } = useAuth();

  return (
    <ScreenContainer tabBar>
      <Text style={[styles.title, { color: theme.colors.text }]}>Configurações</Text>

      <AppCard style={styles.card}>
        <Text style={{ color: theme.colors.text, fontWeight: "600" }}>{user?.name}</Text>
        <Text style={{ color: theme.colors.textMuted, fontSize: fontSize.sm }}>{user?.email}</Text>
      </AppCard>

      {/* Item 09 do backlog — alternador de tema claro/escuro */}
      <AppCard style={[styles.card, styles.row]}>
        <Text style={{ color: theme.colors.text }}>Modo escuro</Text>
        <Switch value={mode === "dark"} onValueChange={toggleTheme} />
      </AppCard>

      <Pressable onPress={logout} style={styles.logoutButton}>
        <Text style={{ color: theme.colors.danger, fontWeight: "600" }}>Sair da conta</Text>
      </Pressable>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: fontSize.xl, fontFamily: fontFamilies.headline, marginTop: spacing.lg, marginBottom: spacing.lg },
  card: { marginBottom: spacing.md },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  logoutButton: { marginTop: spacing.lg, alignItems: "center" },
});
