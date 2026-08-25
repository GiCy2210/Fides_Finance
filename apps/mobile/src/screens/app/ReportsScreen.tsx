import React, { useCallback, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useFocusEffect } from "@react-navigation/native";

import { AppCard } from "../../components/AppCard";
import { ScreenContainer } from "../../components/ScreenContainer";
import { useAppTheme } from "../../contexts/ThemeContext";
import { reportService } from "../../services/reportService";
import { CategoryReport } from "../../types/models";
import { spacing, fontSize, radius } from "../../theme/spacing";
import { fontFamilies } from "../../theme/typography";

function formatCurrency(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// Barras simples em CSS/Views — leve o suficiente para não depender de libs de
// gráfico. Se quiser gráficos mais ricos depois, dá pra trocar por
// react-native-svg + victory-native sem mudar a tela.
export function ReportsScreen() {
  const { theme } = useAppTheme();
  const [report, setReport] = useState<CategoryReport[]>([]);

  const load = useCallback(async () => {
    try {
      setReport(await reportService.byCategory());
    } catch {
      // mantém o relatório anterior
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  const despesas = report.filter((r) => r.type === "despesa");
  const maxTotal = Math.max(...despesas.map((d) => d.total), 1);

  return (
    <ScreenContainer padded={false} tabBar>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Relatórios do mês</Text>

        <AppCard>
          <Text style={[styles.sectionTitle, { color: theme.colors.textMuted }]}>Despesas por categoria</Text>

          {despesas.length === 0 ? (
            <Text style={{ color: theme.colors.textMuted, marginTop: spacing.md }}>
              Sem despesas registradas neste mês.
            </Text>
          ) : (
            despesas.map((item) => (
              <View key={item.category ?? "sem-categoria"} style={styles.barRow}>
                <Text style={[styles.barLabel, { color: theme.colors.text }]}>
                  {item.category ?? "Sem categoria"}
                </Text>
                <View style={[styles.barTrack, { backgroundColor: theme.colors.surfaceAlt }]}>
                  <View
                    style={[
                      styles.barFill,
                      {
                        width: `${(item.total / maxTotal) * 100}%`,
                        backgroundColor: item.color || theme.colors.danger,
                      },
                    ]}
                  />
                </View>
                <Text style={[styles.barValue, { color: theme.colors.textMuted }]}>
                  {formatCurrency(item.total)}
                </Text>
              </View>
            ))
          )}
        </AppCard>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: spacing.lg, paddingBottom: spacing.xxl },
  title: { fontSize: fontSize.xl, fontFamily: fontFamilies.headline, marginBottom: spacing.lg },
  sectionTitle: { fontSize: fontSize.sm, fontWeight: "600", textTransform: "uppercase" },
  barRow: { marginTop: spacing.md },
  barLabel: { fontSize: fontSize.sm, fontWeight: "600", marginBottom: spacing.xs },
  barTrack: { height: 10, borderRadius: radius.pill, overflow: "hidden" },
  barFill: { height: "100%", borderRadius: radius.pill },
  barValue: { fontSize: fontSize.xs, marginTop: spacing.xs, textAlign: "right" },
});
