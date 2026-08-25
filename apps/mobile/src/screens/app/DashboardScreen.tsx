import React, { useCallback, useState } from "react";
import { RefreshControl, ScrollView, StyleSheet, Text, View } from "react-native";
import { useFocusEffect } from "@react-navigation/native";

import { AppCard } from "../../components/AppCard";
import { ScreenContainer } from "../../components/ScreenContainer";
import { useAppTheme } from "../../contexts/ThemeContext";
import { useAuth } from "../../contexts/AuthContext";
import { dashboardService } from "../../services/dashboardService";
import { DashboardSummary } from "../../types/models";
import { spacing, fontSize, radius } from "../../theme/spacing";
import { fontFamilies } from "../../theme/typography";

function formatCurrency(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function DashboardScreen() {
  const { theme } = useAppTheme();
  const { user } = useAuth();
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      const data = await dashboardService.summary();
      setSummary(data);
    } catch {
      // silencioso: a tela mostra os cards vazios até a próxima tentativa
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  };

  return (
    <ScreenContainer padded={false} tabBar>
      <ScrollView
        contentContainerStyle={styles.scroll}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <Text style={[styles.greeting, { color: theme.colors.textMuted }]}>Olá, {user?.name?.split(" ")[0]}</Text>
        <Text style={[styles.title, { color: theme.colors.text }]}>Resumo do mês</Text>

        <AppCard style={[styles.balanceCard, { backgroundColor: theme.colors.primary }]}>
          <Text style={styles.balanceLabel}>Saldo do mês</Text>
          <Text style={styles.balanceValue}>{summary ? formatCurrency(summary.saldo) : "—"}</Text>
        </AppCard>

        <View style={styles.row}>
          <AppCard style={styles.halfCard}>
            <Text style={[styles.cardLabel, { color: theme.colors.textMuted }]}>Receitas</Text>
            <Text style={[styles.cardValue, { color: theme.colors.success }]}>
              {summary ? formatCurrency(summary.total_receitas) : "—"}
            </Text>
          </AppCard>
          <View style={{ width: spacing.md }} />
          <AppCard style={styles.halfCard}>
            <Text style={[styles.cardLabel, { color: theme.colors.textMuted }]}>Despesas</Text>
            <Text style={[styles.cardValue, { color: theme.colors.danger }]}>
              {summary ? formatCurrency(summary.total_despesas) : "—"}
            </Text>
          </AppCard>
        </View>

        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Últimas movimentações</Text>

        {summary?.recent_transactions?.length ? (
          summary.recent_transactions.map((t) => (
            <AppCard key={t.id} style={styles.transactionCard}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.transactionDesc, { color: theme.colors.text }]}>
                  {t.description || t.category?.name || "Sem descrição"}
                </Text>
                <Text style={[styles.transactionDate, { color: theme.colors.textMuted }]}>{t.date}</Text>
              </View>
              <Text
                style={[
                  styles.transactionAmount,
                  { color: t.type === "receita" ? theme.colors.success : theme.colors.danger },
                ]}
              >
                {t.type === "receita" ? "+" : "-"} {formatCurrency(t.amount)}
              </Text>
            </AppCard>
          ))
        ) : (
          <Text style={{ color: theme.colors.textMuted }}>Nenhuma movimentação ainda.</Text>
        )}
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: spacing.lg, paddingBottom: spacing.xxl },
  greeting: { fontSize: fontSize.sm },
  title: { fontSize: fontSize.xl, fontFamily: fontFamilies.headline, marginBottom: spacing.lg },
  balanceCard: { marginBottom: spacing.md, borderWidth: 0 },
  balanceLabel: { color: "#FFFFFF", opacity: 0.85, fontSize: fontSize.sm },
  balanceValue: { color: "#FFFFFF", fontSize: fontSize.xxl, fontFamily: fontFamilies.headline, marginTop: spacing.xs },
  row: { flexDirection: "row", marginBottom: spacing.lg },
  halfCard: { flex: 1 },
  cardLabel: { fontSize: fontSize.sm },
  cardValue: { fontSize: fontSize.lg, fontWeight: "700", marginTop: spacing.xs },
  sectionTitle: { fontSize: fontSize.md, fontWeight: "700", marginBottom: spacing.sm },
  transactionCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.sm,
    paddingVertical: spacing.md,
  },
  transactionDesc: { fontSize: fontSize.sm, fontWeight: "600" },
  transactionDate: { fontSize: fontSize.xs, marginTop: 2 },
  transactionAmount: { fontSize: fontSize.sm, fontWeight: "700" },
});
